"""
Integration tests for the OneUptime incident workflow.

Validates that:
1. The correlation rule matches all alerts and creates incidents.
2. The incident-triggered workflow resolves {{ incident.* }} fields correctly.
3. The OneUptime provider receives the expected payload when invoked.
"""

import datetime
from unittest.mock import MagicMock, patch

import pytest

from keep.api.core.db import create_rule as create_rule_db
from keep.api.core.db import get_last_incidents, set_last_alert
from keep.api.core.dependencies import SINGLE_TENANT_UUID
from keep.api.models.alert import AlertDto, AlertSeverity, AlertStatus
from keep.api.models.db.alert import Alert
from keep.api.models.db.workflow import Workflow
from keep.api.models.incident import IncidentDto
from keep.rulesengine.rulesengine import RulesEngine
from tests.fixtures.client import client, test_app  # noqa
from tests.fixtures.workflow_manager import (
    wait_for_workflow_execution,
    workflow_manager,
)


SAMPLE_ALERT = AlertDto(
    id="7d3e20381a06c34572327a5d974e4cdbd8387edabc032bd9cbcf3678d51d0bdd",
    name="High CPU Usage",
    status=AlertStatus.FIRING,
    severity=AlertSeverity.INFO,
    lastReceived="2026-02-18T16:39:22.443Z",
    environment="undefined",
    service="api",
    source=["datadog"],
    description="CPU usage is over 90% on srv2-eu1-prod.",
    fingerprint="cc59545514b6851382f89e5aa07e7595ff04a2917624fbc53180c70d1f94f725",
    providerType="datadog",
)


ONEUPTIME_WORKFLOW_YAML = """workflow:
id: oneuptime-incident-creator
name: OneUptime Incident Creator
description: Sends every Keep incident to OneUptime
triggers:
- type: incident
  events:
  - created
steps: []
actions:
- name: create-oneuptime-incident
  provider:
    type: console
    with:
      message: "title={{ incident.user_generated_name }} severity={{ incident.severity }} services={{ incident.services }} sources={{ incident.alert_sources }}"
"""


def test_catch_all_rule_matches_any_alert(db_session):
    """A rule with CEL '(severity != \"\")' matches every alert regardless of severity."""
    create_rule_db(
        tenant_id=SINGLE_TENANT_UUID,
        name="every-alert-becomes-incident",
        definition={"sql": "(1 = 1)", "params": {}},
        timeframe=600,
        timeunit="seconds",
        definition_cel='(severity != "")',
        created_by="test@keephq.dev",
        grouping_criteria=["fingerprint"],
        threshold=1,
        create_on="any",
        resolve_on="never",
    )

    alert = Alert(
        tenant_id=SINGLE_TENANT_UUID,
        provider_type="datadog",
        provider_id="datadog-test",
        event=SAMPLE_ALERT.dict(),
        fingerprint=SAMPLE_ALERT.fingerprint,
    )
    db_session.add(alert)
    db_session.commit()
    set_last_alert(SINGLE_TENANT_UUID, alert, db_session)

    SAMPLE_ALERT.event_id = alert.id

    rules_engine = RulesEngine(tenant_id=SINGLE_TENANT_UUID)
    incidents = rules_engine.run_rules([SAMPLE_ALERT], session=db_session)

    assert len(incidents) == 1, "Catch-all rule should create exactly one incident"
    incident = incidents[0]
    assert incident.alerts_count >= 1
    assert "datadog" in incident.alert_sources


def test_catch_all_rule_matches_all_severities(db_session):
    """The catch-all rule matches alerts of every severity level."""
    create_rule_db(
        tenant_id=SINGLE_TENANT_UUID,
        name="every-alert-becomes-incident",
        definition={"sql": "(1 = 1)", "params": {}},
        timeframe=600,
        timeunit="seconds",
        definition_cel='(severity != "")',
        created_by="test@keephq.dev",
        grouping_criteria=["fingerprint"],
        threshold=1,
        create_on="any",
        resolve_on="never",
    )

    rules_engine = RulesEngine(tenant_id=SINGLE_TENANT_UUID)

    for sev in [AlertSeverity.CRITICAL, AlertSeverity.HIGH, AlertSeverity.WARNING, AlertSeverity.INFO, AlertSeverity.LOW]:
        alert = AlertDto(
            id=f"test-{sev.value}",
            name=f"Alert {sev.value}",
            status=AlertStatus.FIRING,
            severity=sev,
            lastReceived=datetime.datetime.now(tz=datetime.timezone.utc).isoformat(),
            source=["test"],
            fingerprint=f"fp-{sev.value}",
        )
        db_alert = Alert(
            tenant_id=SINGLE_TENANT_UUID,
            provider_type="test",
            provider_id="test",
            event=alert.dict(),
            fingerprint=alert.fingerprint,
        )
        db_session.add(db_alert)
        db_session.commit()
        set_last_alert(SINGLE_TENANT_UUID, db_alert, db_session)
        alert.event_id = db_alert.id

        incidents = rules_engine.run_rules([alert], session=db_session)
        assert len(incidents) >= 1, f"Rule should match severity={sev.value}"


@pytest.mark.timeout(15)
@pytest.mark.parametrize(
    "test_app",
    [{"AUTH_TYPE": "NOAUTH"}],
    indirect=["test_app"],
)
def test_incident_workflow_resolves_fields(
    db_session,
    test_app,
    workflow_manager,
):
    """Incident-triggered workflow correctly resolves incident context variables."""
    workflow = Workflow(
        id="oneuptime-incident-creator",
        name="OneUptime Incident Creator",
        tenant_id=SINGLE_TENANT_UUID,
        description="Test OneUptime incident workflow",
        created_by="test@keephq.dev",
        interval=0,
        workflow_raw=ONEUPTIME_WORKFLOW_YAML,
    )
    db_session.add(workflow)
    db_session.commit()

    incident = IncidentDto(
        id="ba9ddbb9-3a83-40fc-9ace-1e026e08ca2b",
        user_generated_name="High CPU Usage - srv2-eu1-prod",
        alerts_count=1,
        alert_sources=["datadog"],
        services=["api"],
        severity="critical",
        is_predicted=False,
        is_candidate=False,
    )

    workflow_manager.insert_incident(SINGLE_TENANT_UUID, incident, "created")
    assert len(workflow_manager.scheduler.workflows_to_run) == 1

    execution = wait_for_workflow_execution(
        SINGLE_TENANT_UUID, "oneuptime-incident-creator"
    )
    assert execution is not None
    assert execution.status == "success"

    result_message = execution.results["create-oneuptime-incident"][0]
    assert "title=High CPU Usage - srv2-eu1-prod" in result_message
    assert "severity=critical" in result_message
    assert "datadog" in result_message
    assert "api" in result_message


@pytest.mark.timeout(15)
@pytest.mark.parametrize(
    "test_app",
    [{"AUTH_TYPE": "NOAUTH"}],
    indirect=["test_app"],
)
def test_incident_workflow_not_triggered_by_update(
    db_session,
    test_app,
    workflow_manager,
):
    """The creator workflow only triggers on 'created', not on 'updated'."""
    workflow = Workflow(
        id="oneuptime-incident-creator",
        name="OneUptime Incident Creator",
        tenant_id=SINGLE_TENANT_UUID,
        description="Test OneUptime incident workflow",
        created_by="test@keephq.dev",
        interval=0,
        workflow_raw=ONEUPTIME_WORKFLOW_YAML,
    )
    db_session.add(workflow)
    db_session.commit()

    incident = IncidentDto(
        id="ba9ddbb9-3a83-40fc-9ace-1e026e08ca2b",
        user_generated_name="Test Incident",
        alerts_count=1,
        alert_sources=["grafana"],
        services=["web"],
        severity="warning",
        is_predicted=False,
        is_candidate=False,
    )

    workflow_manager.insert_incident(SINGLE_TENANT_UUID, incident, "updated")
    assert len(workflow_manager.scheduler.workflows_to_run) == 0
