from pydantic import BaseModel


class HostSchema(BaseModel):
    hostname: str
    system_release: str
    disk: str
    memory: str
    cpu: str
