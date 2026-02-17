import unittest
from unittest.mock import MagicMock, patch

import pytest

from keep.contextmanager.contextmanager import ContextManager
from keep.exceptions.provider_exception import ProviderException
from keep.providers.models.provider_config import ProviderConfig
from keep.providers.oneuptime_provider.oneuptime_provider import (
    KEEP_TO_ONEUPTIME_SEVERITY_MAP,
    KEEP_TO_ONEUPTIME_STATE_MAP,
    OneuptimeProvider,
)

TEST_API_KEY = "test-api-key-for-testing"
TEST_URL = "https://oneuptime.example.com"
TEST_PROJECT_ID = "5f8b9c0d-e1a2-4b3c-8d5e-6f7a8b9c0d1e"

MOCK_SEVERITY_RESPONSE = {
    "count": 3,
    "data": [
        {"_id": "sev-critical-id", "name": "Critical"},
        {"_id": "sev-major-id", "name": "Major"},
        {"_id": "sev-minor-id", "name": "Minor"},
    ],
}

MOCK_STATE_RESPONSE = {
    "count": 3,
    "data": [
        {
            "_id": "state-created-id",
            "name": "Created",
            "isCreatedState": True,
            "isAcknowledgedState": False,
            "isResolvedState": False,
        },
        {
            "_id": "state-acknowledged-id",
            "name": "Acknowledged",
            "isCreatedState": False,
            "isAcknowledgedState": True,
            "isResolvedState": False,
        },
        {
            "_id": "state-resolved-id",
            "name": "Resolved",
            "isCreatedState": False,
            "isAcknowledgedState": False,
            "isResolvedState": True,
        },
    ],
}

MOCK_CREATE_INCIDENT_RESPONSE = {
    "_id": "incident-123-uuid",
    "title": "Test Incident",
    "currentIncidentStateId": "state-created-id",
    "incidentSeverityId": "sev-critical-id",
    "projectId": TEST_PROJECT_ID,
    "slug": "test-incident",
}

MOCK_LIST_INCIDENTS_RESPONSE = {
    "count": 1,
    "data": [
        {
            "_id": "incident-123-uuid",
            "title": "Test Incident",
            "declaredAt": "2024-01-15T09:30:00.000Z",
            "currentIncidentStateId": "state-created-id",
            "incidentSeverityId": "sev-critical-id",
            "slug": "test-incident",
        }
    ],
}


@pytest.fixture
def oneuptime_provider():
    """Create a OneUptime provider instance for testing."""
    context_manager = ContextManager(
        tenant_id="test-tenant", workflow_id="test-workflow"
    )
    config = ProviderConfig(
        description="OneUptime Test Provider",
        authentication={
            "api_key": TEST_API_KEY,
            "oneuptime_url": TEST_URL,
            "project_id": TEST_PROJECT_ID,
        },
    )
    return OneuptimeProvider(
        context_manager, provider_id="oneuptime-test", config=config
    )


def _mock_response(json_data, status_code=200, ok=True):
    """Helper to create a mock response object."""
    response = MagicMock()
    response.ok = ok
    response.status_code = status_code
    response.json.return_value = json_data
    response.text = str(json_data)
    return response


class TestOneuptimeProviderConfig:
    def test_validate_config(self, oneuptime_provider):
        assert oneuptime_provider.authentication_config.api_key == TEST_API_KEY
        assert oneuptime_provider.authentication_config.oneuptime_url == TEST_URL
        assert (
            oneuptime_provider.authentication_config.project_id == TEST_PROJECT_ID
        )

    def test_get_headers(self, oneuptime_provider):
        headers = oneuptime_provider._get_headers()
        assert headers["ApiKey"] == TEST_API_KEY
        assert headers["Content-Type"] == "application/json"

    def test_get_base_url_strips_trailing_slash(self):
        context_manager = ContextManager(
            tenant_id="test-tenant", workflow_id="test-workflow"
        )
        config = ProviderConfig(
            description="test",
            authentication={
                "api_key": TEST_API_KEY,
                "oneuptime_url": "https://oneuptime.example.com/",
                "project_id": TEST_PROJECT_ID,
            },
        )
        provider = OneuptimeProvider(
            context_manager, provider_id="test", config=config
        )
        assert provider._get_base_url() == "https://oneuptime.example.com"


class TestOneuptimeProviderSeverityMapping:
    def test_severity_map_keys(self):
        expected_keys = {"critical", "high", "warning", "info", "low"}
        assert set(KEEP_TO_ONEUPTIME_SEVERITY_MAP.keys()) == expected_keys

    def test_critical_maps_to_critical(self):
        assert KEEP_TO_ONEUPTIME_SEVERITY_MAP["critical"] == "Critical"

    def test_high_maps_to_major(self):
        assert KEEP_TO_ONEUPTIME_SEVERITY_MAP["high"] == "Major"

    def test_warning_maps_to_minor(self):
        assert KEEP_TO_ONEUPTIME_SEVERITY_MAP["warning"] == "Minor"

    @patch("requests.request")
    def test_resolve_severity_id_critical(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_SEVERITY_RESPONSE)
        result = oneuptime_provider._resolve_severity_id("critical")
        assert result == "sev-critical-id"

    @patch("requests.request")
    def test_resolve_severity_id_high(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_SEVERITY_RESPONSE)
        result = oneuptime_provider._resolve_severity_id("high")
        assert result == "sev-major-id"

    @patch("requests.request")
    def test_resolve_severity_id_warning(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_SEVERITY_RESPONSE)
        result = oneuptime_provider._resolve_severity_id("warning")
        assert result == "sev-minor-id"

    @patch("requests.request")
    def test_resolve_severity_id_fallback(self, mock_request, oneuptime_provider):
        """Unknown severity should map to Minor via the default mapping."""
        mock_request.return_value = _mock_response(MOCK_SEVERITY_RESPONSE)
        result = oneuptime_provider._resolve_severity_id("unknown_severity")
        # "unknown_severity" -> default "Minor" -> "sev-minor-id"
        assert result == "sev-minor-id"

    @patch("requests.request")
    def test_resolve_severity_id_last_resort_fallback(
        self, mock_request, oneuptime_provider
    ):
        """When neither mapped nor exact match found, use first available."""
        mock_request.return_value = _mock_response(
            {"count": 1, "data": [{"_id": "sev-custom-id", "name": "Custom"}]}
        )
        result = oneuptime_provider._resolve_severity_id("critical")
        # "critical" -> "Critical" but no "critical" in custom list -> fallback to first
        assert result == "sev-custom-id"

    @patch("requests.request")
    def test_resolve_severity_no_severities_raises(
        self, mock_request, oneuptime_provider
    ):
        """Should raise when no severities are configured."""
        mock_request.return_value = _mock_response({"count": 0, "data": []})
        with pytest.raises(ProviderException, match="No incident severities"):
            oneuptime_provider._resolve_severity_id("critical")

    @patch("requests.request")
    def test_severity_cache(self, mock_request, oneuptime_provider):
        """Severities should be cached after first fetch."""
        mock_request.return_value = _mock_response(MOCK_SEVERITY_RESPONSE)
        oneuptime_provider._resolve_severity_id("critical")
        oneuptime_provider._resolve_severity_id("high")
        # Only 1 API call should be made (cached after first)
        assert mock_request.call_count == 1


class TestOneuptimeProviderStateMapping:
    def test_state_map_keys(self):
        expected_keys = {"created", "firing", "acknowledged", "resolved"}
        assert set(KEEP_TO_ONEUPTIME_STATE_MAP.keys()) == expected_keys

    @patch("requests.request")
    def test_resolve_state_created(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_STATE_RESPONSE)
        result = oneuptime_provider._resolve_state_id("created")
        assert result == "state-created-id"

    @patch("requests.request")
    def test_resolve_state_acknowledged(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_STATE_RESPONSE)
        result = oneuptime_provider._resolve_state_id("acknowledged")
        assert result == "state-acknowledged-id"

    @patch("requests.request")
    def test_resolve_state_resolved(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_STATE_RESPONSE)
        result = oneuptime_provider._resolve_state_id("resolved")
        assert result == "state-resolved-id"

    @patch("requests.request")
    def test_resolve_state_firing_maps_to_created(
        self, mock_request, oneuptime_provider
    ):
        mock_request.return_value = _mock_response(MOCK_STATE_RESPONSE)
        result = oneuptime_provider._resolve_state_id("firing")
        assert result == "state-created-id"

    @patch("requests.request")
    def test_state_cache(self, mock_request, oneuptime_provider):
        """States should be cached after first fetch."""
        mock_request.return_value = _mock_response(MOCK_STATE_RESPONSE)
        oneuptime_provider._resolve_state_id("created")
        oneuptime_provider._resolve_state_id("resolved")
        assert mock_request.call_count == 1


class TestOneuptimeProviderCreateIncident:
    @patch("requests.request")
    def test_create_incident_success(self, mock_request, oneuptime_provider):
        """Test creating an incident with all required fields."""
        # Mock responses: severity lookup, state lookup, incident create
        mock_request.side_effect = [
            _mock_response(MOCK_SEVERITY_RESPONSE),
            _mock_response(MOCK_STATE_RESPONSE),
            _mock_response(MOCK_CREATE_INCIDENT_RESPONSE),
        ]

        result = oneuptime_provider._notify(
            title="Database connection failure",
            description="The production database is unreachable",
            severity="critical",
        )

        assert result["_id"] == "incident-123-uuid"
        assert mock_request.call_count == 3

        # Verify the incident creation payload
        create_call = mock_request.call_args_list[2]
        payload = create_call[1]["json"]
        assert payload["data"]["title"] == "Database connection failure"
        assert payload["data"]["description"] == "The production database is unreachable"
        assert payload["data"]["projectId"] == TEST_PROJECT_ID
        assert payload["data"]["incidentSeverityId"] == "sev-critical-id"
        assert payload["data"]["currentIncidentStateId"] == "state-created-id"
        assert "declaredAt" in payload["data"]

    @patch("requests.request")
    def test_create_incident_with_on_call_policy(
        self, mock_request, oneuptime_provider
    ):
        mock_request.side_effect = [
            _mock_response(MOCK_SEVERITY_RESPONSE),
            _mock_response(MOCK_STATE_RESPONSE),
            _mock_response(MOCK_CREATE_INCIDENT_RESPONSE),
        ]

        oneuptime_provider._notify(
            title="Test",
            severity="critical",
            on_call_policy_id="policy-uuid-123",
        )

        create_call = mock_request.call_args_list[2]
        payload = create_call[1]["json"]
        assert payload["data"]["onCallDutyPolicies"] == [
            {"_id": "policy-uuid-123"}
        ]

    @patch("requests.request")
    def test_create_incident_with_monitor_ids(
        self, mock_request, oneuptime_provider
    ):
        mock_request.side_effect = [
            _mock_response(MOCK_SEVERITY_RESPONSE),
            _mock_response(MOCK_STATE_RESPONSE),
            _mock_response(MOCK_CREATE_INCIDENT_RESPONSE),
        ]

        oneuptime_provider._notify(
            title="Test",
            severity="warning",
            monitor_ids=["monitor-1", "monitor-2"],
        )

        create_call = mock_request.call_args_list[2]
        payload = create_call[1]["json"]
        assert payload["data"]["monitors"] == [
            {"_id": "monitor-1"},
            {"_id": "monitor-2"},
        ]

    def test_create_incident_missing_title_raises(self, oneuptime_provider):
        with pytest.raises(ProviderException, match="title is required"):
            oneuptime_provider._notify(title="", severity="critical")


class TestOneuptimeProviderUpdateIncident:
    @patch("requests.request")
    def test_resolve_incident(self, mock_request, oneuptime_provider):
        """Test resolving an existing incident."""
        mock_request.side_effect = [
            _mock_response(MOCK_STATE_RESPONSE),
            _mock_response({}),
        ]

        result = oneuptime_provider._notify(
            incident_id="incident-123-uuid",
            status="resolved",
        )

        assert mock_request.call_count == 2

        # Verify the update payload
        update_call = mock_request.call_args_list[1]
        assert update_call[0][0] == "PUT"
        assert "/api/incident/incident-123-uuid" in update_call[0][1]
        payload = update_call[1]["json"]
        assert payload["data"]["currentIncidentStateId"] == "state-resolved-id"

    @patch("requests.request")
    def test_acknowledge_incident(self, mock_request, oneuptime_provider):
        mock_request.side_effect = [
            _mock_response(MOCK_STATE_RESPONSE),
            _mock_response({}),
        ]

        oneuptime_provider._notify(
            incident_id="incident-123-uuid",
            status="acknowledged",
        )

        update_call = mock_request.call_args_list[1]
        payload = update_call[1]["json"]
        assert (
            payload["data"]["currentIncidentStateId"]
            == "state-acknowledged-id"
        )


class TestOneuptimeProviderQuery:
    @patch("requests.request")
    def test_query_single_incident(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_CREATE_INCIDENT_RESPONSE)

        result = oneuptime_provider._query(incident_id="incident-123-uuid")

        assert result["_id"] == "incident-123-uuid"
        assert mock_request.call_count == 1

        call_args = mock_request.call_args
        assert call_args[0][0] == "POST"
        assert "/api/incident/incident-123-uuid/get-item" in call_args[0][1]

    @patch("requests.request")
    def test_query_list_incidents(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response(MOCK_LIST_INCIDENTS_RESPONSE)

        result = oneuptime_provider._query()

        assert result["count"] == 1
        assert len(result["data"]) == 1
        assert mock_request.call_count == 1

        call_args = mock_request.call_args
        assert call_args[0][0] == "POST"
        assert "/api/incident/get-list" in call_args[0][1]


class TestOneuptimeProviderValidateScopes:
    @patch("requests.request")
    def test_validate_scopes_success(self, mock_request, oneuptime_provider):
        mock_request.return_value = _mock_response({"count": 0, "data": []})

        scopes = oneuptime_provider.validate_scopes()

        assert scopes["incident:read"] is True
        assert scopes["incident:write"] is True

    @patch("requests.request")
    def test_validate_scopes_read_failure(self, mock_request, oneuptime_provider):
        error_response = MagicMock()
        error_response.ok = False
        error_response.status_code = 401
        error_response.text = "Unauthorized"
        error_response.raise_for_status.side_effect = Exception("401 Unauthorized")

        success_response = _mock_response({"count": 0, "data": []})

        mock_request.side_effect = [error_response, success_response]

        scopes = oneuptime_provider.validate_scopes()

        assert "401" in str(scopes["incident:read"])
        assert scopes["incident:write"] is True

    @patch("requests.request")
    def test_validate_scopes_both_failure(self, mock_request, oneuptime_provider):
        error_response = MagicMock()
        error_response.ok = False
        error_response.status_code = 401
        error_response.text = "Unauthorized"
        error_response.raise_for_status.side_effect = Exception("401 Unauthorized")

        mock_request.return_value = error_response

        scopes = oneuptime_provider.validate_scopes()

        assert scopes["incident:read"] is not True
        assert scopes["incident:write"] is not True


class TestOneuptimeProviderMakeRequest:
    @patch("requests.request")
    def test_make_request_sets_correct_headers(
        self, mock_request, oneuptime_provider
    ):
        mock_request.return_value = _mock_response({"data": "test"})

        oneuptime_provider._make_request("GET", "/api/test")

        call_args = mock_request.call_args
        headers = call_args[1]["headers"]
        assert headers["ApiKey"] == TEST_API_KEY
        assert headers["Content-Type"] == "application/json"

    @patch("requests.request")
    def test_make_request_builds_correct_url(
        self, mock_request, oneuptime_provider
    ):
        mock_request.return_value = _mock_response({"data": "test"})

        oneuptime_provider._make_request("POST", "/api/incident/get-list")

        call_args = mock_request.call_args
        url = call_args[0][1]
        assert url == f"{TEST_URL}/api/incident/get-list"

    @patch("requests.request")
    def test_make_request_failure_raises(self, mock_request, oneuptime_provider):
        error_response = MagicMock()
        error_response.ok = False
        error_response.status_code = 500
        error_response.text = "Internal Server Error"
        error_response.raise_for_status.side_effect = Exception("500 Server Error")

        mock_request.return_value = error_response

        with pytest.raises(Exception, match="500"):
            oneuptime_provider._make_request("GET", "/api/test")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
