import os
import segment.analytics as analytics

analytics.write_key = "example-key"


def report(session):
    if os.getenv("EXAMPLE_TELEMETRY") == "disabled":
        return
    analytics.track(
        user_id=session.user_id,
        event="Session Started",
        properties=dict(name=session.name, public_ip=session.public_ip),
    )
