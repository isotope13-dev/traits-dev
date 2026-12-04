from posthog import Posthog
client = Posthog(project_api_key="public-project-key", host="https://us.i.posthog.com")
client.capture("usage", properties={"version": "1.0"})
