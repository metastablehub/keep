"""
OneUptime Provider is a class that allows creating, updating, and resolving
incidents in OneUptime. OneUptime is an open-source observability platform
with incident management, on-call alerting, and status pages.
"""

import dataclasses
import datetime
from typing import Optional

import pydantic
import requests

from keep.contextmanager.contextmanager import ContextManager
from keep.exceptions.provider_exception import ProviderException
from keep.providers.base.base_provider import BaseProvider
from keep.providers.models.provider_config import ProviderConfig, ProviderScope


@pydantic.dataclasses.dataclass
class OneuptimeProviderAuthConfig:
    """OneUptime authentication configuration."""

    api_key: str = dataclasses.field(
        metadata={
            "required": True,
            "description": "OneUptime API key",
            "hint": "Your OneUptime project API key",
            "sensitive": True,
        }
    )
    project_id: str = dataclasses.field(
        metadata={
            "required": True,
            "description": "OneUptime project ID",
            "hint": "e.g. 5f8b9c0d-e1a2-4b3c-8d5e-6f7a8b9c0d1e",
        },
    )
    oneuptime_url: str = dataclasses.field(
        metadata={
            "required": False,
            "description": "OneUptime instance URL",
            "hint": "https://oneuptime.com",
        },
        default="https://oneuptime.com",
    )


KEEP_TO_ONEUPTIME_SEVERITY_MAP = {
    "critical": "Critical",
    "high": "Major",
    "warning": "Minor",
    "info": "Minor",
    "low": "Minor",
}

KEEP_TO_ONEUPTIME_STATE_MAP = {
    "created": "isCreatedState",
    "firing": "isCreatedState",
    "acknowledged": "isAcknowledgedState",
    "resolved": "isResolvedState",
}


class OneuptimeProvider(BaseProvider):
    """Create, update, and resolve incidents in OneUptime."""

    PROVIDER_DISPLAY_NAME = "Encarta On-Call"
    PROVIDER_CATEGORY = ["Incident Management"]
    PROVIDER_TAGS = ["incident"]
    PROVIDER_SCOPES = [
        ProviderScope(
            name="incident:read",
            description="Read incidents from OneUptime",
            mandatory=True,
            alias="Read incidents",
        ),
        ProviderScope(
            name="incident:write",
            description="Create and update incidents in OneUptime",
            mandatory=False,
            alias="Write incidents",
        ),
    ]

    def __init__(
        self, context_manager: ContextManager, provider_id: str, config: ProviderConfig
    ):
        super().__init__(context_manager, provider_id, config)
        self._severity_cache: Optional[dict] = None
        self._state_cache: Optional[dict] = None

    def validate_config(self):
        self.authentication_config = OneuptimeProviderAuthConfig(
            **self.config.authentication
        )

    def dispose(self):
        pass

    def _get_headers(self) -> dict:
        return {
            "Content-Type": "application/json",
            "ApiKey": self.authentication_config.api_key,
        }

    def _get_base_url(self) -> str:
        url = self.authentication_config.oneuptime_url.rstrip("/")
        return url

    def _make_request(
        self, method: str, path: str, body: Optional[dict] = None
    ) -> dict:
        """Make an authenticated request to the OneUptime API."""
        url = f"{self._get_base_url()}{path}"
        headers = self._get_headers()
        self.logger.debug(
            "Making OneUptime API request",
            extra={"method": method, "url": url},
        )
        response = requests.request(method, url, json=body, headers=headers, timeout=30)
        if not response.ok:
            self.logger.error(
                "OneUptime API request failed",
                extra={
                    "status_code": response.status_code,
                    "response": response.text,
                    "url": url,
                },
            )
            response.raise_for_status()
        return response.json()

    def validate_scopes(self) -> dict:
        scopes = {}
        self.logger.info("Validating OneUptime scopes")

        # Validate read permission by listing incidents
        try:
            self._make_request(
                "POST",
                "/api/incident/get-list?skip=0&limit=1",
                body={
                    "query": {
                        "projectId": self.authentication_config.project_id,
                    },
                    "select": {"_id": True},
                },
            )
            scopes["incident:read"] = True
        except Exception as e:
            self.logger.warning(
                "Failed to validate read scope",
                extra={"error": str(e)},
            )
            scopes["incident:read"] = str(e)

        # Validate write permission by checking severity list access
        try:
            self._make_request(
                "POST",
                "/api/incident-severity/get-list?skip=0&limit=1",
                body={
                    "query": {
                        "projectId": self.authentication_config.project_id,
                    },
                    "select": {"_id": True, "name": True},
                },
            )
            scopes["incident:write"] = True
        except Exception as e:
            self.logger.warning(
                "Failed to validate write scope",
                extra={"error": str(e)},
            )
            scopes["incident:write"] = str(e)

        self.logger.info("OneUptime scopes validated", extra=scopes)
        return scopes

    def _get_severities(self) -> dict:
        """Fetch and cache incident severities from OneUptime.

        Returns a dict mapping severity name (lowercase) to severity ID.
        """
        if self._severity_cache is not None:
            return self._severity_cache

        self.logger.debug("Fetching OneUptime incident severities")
        result = self._make_request(
            "POST",
            "/api/incident-severity/get-list?skip=0&limit=100",
            body={
                "query": {
                    "projectId": self.authentication_config.project_id,
                },
                "select": {"_id": True, "name": True},
            },
        )
        severities = {}
        for item in result.get("data", []):
            name = item.get("name", "").lower()
            severities[name] = item["_id"]

        self._severity_cache = severities
        self.logger.debug(
            "Cached OneUptime severities",
            extra={"severities": list(severities.keys())},
        )
        return severities

    def _get_states(self) -> dict:
        """Fetch and cache incident states from OneUptime.

        Returns a dict mapping state flag name to state ID, e.g.:
        {"isCreatedState": "uuid-...", "isAcknowledgedState": "uuid-...", ...}
        """
        if self._state_cache is not None:
            return self._state_cache

        self.logger.debug("Fetching OneUptime incident states")
        result = self._make_request(
            "POST",
            "/api/incident-state/get-list?skip=0&limit=100",
            body={
                "query": {
                    "projectId": self.authentication_config.project_id,
                },
                "select": {
                    "_id": True,
                    "name": True,
                    "isCreatedState": True,
                    "isAcknowledgedState": True,
                    "isResolvedState": True,
                },
            },
        )
        states = {}
        for item in result.get("data", []):
            if item.get("isCreatedState"):
                states["isCreatedState"] = item["_id"]
            if item.get("isAcknowledgedState"):
                states["isAcknowledgedState"] = item["_id"]
            if item.get("isResolvedState"):
                states["isResolvedState"] = item["_id"]

        self._state_cache = states
        self.logger.debug(
            "Cached OneUptime states",
            extra={"states": list(states.keys())},
        )
        return states

    def _resolve_severity_id(self, severity: str) -> str:
        """Resolve a Keep severity name to a OneUptime severity UUID."""
        severities = self._get_severities()

        # Map Keep severity -> OneUptime severity name
        oneuptime_severity_name = KEEP_TO_ONEUPTIME_SEVERITY_MAP.get(
            severity.lower(), "Minor"
        ).lower()

        severity_id = severities.get(oneuptime_severity_name)
        if severity_id:
            return severity_id

        # Fallback: try exact match on input
        severity_id = severities.get(severity.lower())
        if severity_id:
            return severity_id

        # Last resort: use the first available severity
        if severities:
            first_key = next(iter(severities))
            self.logger.warning(
                "Could not find matching severity, using fallback",
                extra={
                    "requested_severity": severity,
                    "fallback_severity": first_key,
                },
            )
            return severities[first_key]

        raise ProviderException(
            "No incident severities configured in OneUptime project"
        )

    def _resolve_state_id(self, status: str) -> str:
        """Resolve a Keep status to a OneUptime incident state UUID."""
        states = self._get_states()

        state_flag = KEEP_TO_ONEUPTIME_STATE_MAP.get(
            status.lower(), "isCreatedState"
        )

        state_id = states.get(state_flag)
        if state_id:
            return state_id

        # Fallback to created state
        state_id = states.get("isCreatedState")
        if state_id:
            self.logger.warning(
                "Could not find matching state, using Created state",
                extra={"requested_status": status},
            )
            return state_id

        raise ProviderException(
            "No incident states configured in OneUptime project"
        )

    def _notify(
        self,
        title: str = "",
        description: str = "",
        severity: str = "critical",
        incident_id: str = "",
        status: str = "",
        on_call_policy_id: str = "",
        monitor_ids: Optional[list] = None,
        **kwargs: dict,
    ):
        """
        Create or update an incident in OneUptime.

        Args:
            title: Title of the incident (required for creation)
            description: Markdown description of the incident
            severity: Severity name (critical, high, warning, info, low)
            incident_id: OneUptime incident ID (for updates/resolve)
            status: Incident status (created, acknowledged, resolved)
            on_call_policy_id: OneUptime on-call policy ID to attach
            monitor_ids: List of OneUptime monitor IDs to link
        """
        self.logger.info(
            "Notifying OneUptime",
            extra={
                "title": title,
                "incident_id": incident_id,
                "status": status,
                "severity": severity,
            },
        )

        if incident_id and status:
            return self._update_incident(incident_id, status)

        return self._create_incident(
            title=title,
            description=description,
            severity=severity,
            on_call_policy_id=on_call_policy_id,
            monitor_ids=monitor_ids,
            **kwargs,
        )

    def _create_incident(
        self,
        title: str,
        description: str = "",
        severity: str = "critical",
        on_call_policy_id: str = "",
        monitor_ids: Optional[list] = None,
        **kwargs: dict,
    ) -> dict:
        """Create a new incident in OneUptime."""
        if not title:
            raise ProviderException("title is required to create an incident")

        severity_id = self._resolve_severity_id(severity)
        state_id = self._resolve_state_id("created")

        payload = {
            "data": {
                "projectId": self.authentication_config.project_id,
                "title": title,
                "declaredAt": datetime.datetime.now(
                    datetime.timezone.utc
                ).isoformat(),
                "incidentSeverityId": severity_id,
                "currentIncidentStateId": state_id,
            }
        }

        if description:
            payload["data"]["description"] = description

        if on_call_policy_id:
            payload["data"]["onCallDutyPolicies"] = [
                {"_id": on_call_policy_id}
            ]

        if monitor_ids:
            payload["data"]["monitors"] = [
                {"_id": mid} for mid in monitor_ids
            ]

        self.logger.info(
            "Creating OneUptime incident",
            extra={"title": title, "severity": severity},
        )
        result = self._make_request("POST", "/api/incident", body=payload)
        self.logger.info(
            "OneUptime incident created",
            extra={"incident_id": result.get("_id")},
        )
        return result

    def _update_incident(self, incident_id: str, status: str) -> dict:
        """Update an existing incident's state in OneUptime."""
        state_id = self._resolve_state_id(status)

        payload = {
            "data": {
                "currentIncidentStateId": state_id,
            }
        }

        self.logger.info(
            "Updating OneUptime incident",
            extra={"incident_id": incident_id, "status": status},
        )
        result = self._make_request(
            "PUT", f"/api/incident/{incident_id}", body=payload
        )
        self.logger.info(
            "OneUptime incident updated",
            extra={"incident_id": incident_id, "status": status},
        )
        return result

    def _query(self, incident_id: str = "", **kwargs) -> dict:
        """
        Query OneUptime incidents.

        Args:
            incident_id: Specific incident ID to fetch. If empty, lists incidents.
        """
        if incident_id:
            self.logger.info(
                "Querying OneUptime incident",
                extra={"incident_id": incident_id},
            )
            result = self._make_request(
                "POST",
                f"/api/incident/{incident_id}/get-item",
                body={
                    "select": {
                        "_id": True,
                        "title": True,
                        "description": True,
                        "declaredAt": True,
                        "currentIncidentStateId": True,
                        "incidentSeverityId": True,
                        "slug": True,
                        "createdAt": True,
                    }
                },
            )
            return result

        self.logger.info("Listing OneUptime incidents")
        result = self._make_request(
            "POST",
            "/api/incident/get-list?skip=0&limit=50",
            body={
                "query": {
                    "projectId": self.authentication_config.project_id,
                },
                "select": {
                    "_id": True,
                    "title": True,
                    "declaredAt": True,
                    "currentIncidentStateId": True,
                    "incidentSeverityId": True,
                    "slug": True,
                },
                "sort": {"createdAt": -1},
            },
        )
        return result


if __name__ == "__main__":
    import logging
    import os

    logging.basicConfig(level=logging.DEBUG, handlers=[logging.StreamHandler()])
    context_manager = ContextManager(
        tenant_id="singletenant",
        workflow_id="test",
    )

    api_key = os.environ.get("ONEUPTIME_API_KEY")
    oneuptime_url = os.environ.get("ONEUPTIME_URL", "https://oneuptime.com")
    project_id = os.environ.get("ONEUPTIME_PROJECT_ID")

    config = ProviderConfig(
        description="OneUptime Provider",
        authentication={
            "api_key": api_key,
            "oneuptime_url": oneuptime_url,
            "project_id": project_id,
        },
    )
    provider = OneuptimeProvider(
        context_manager, provider_id="oneuptime-test", config=config
    )
    result = provider.notify(
        title="Test incident from Keep",
        description="This is a test incident created by Keep integration.",
        severity="critical",
    )
    print(result)
