# synthetic eval generator
incident_id = "INC-EVAL-001"
template_id = "T-001"
templates = [
    ("template_id", "T-001"),
    ("template_id", "T-002"),
    ("template_id", "T-003"),
    ("template_id", "T-004"),
    ("template_id", "T-005"),
    ("template_id", "T-006"),
    ("template_id", "T-007"),
    ("template_id", "T-008"),
    ("template_id", "T-009"),
    ("template_id", "T-010"),
]
def make(incident_id, template_id):
    return {"incident_id": incident_id, "template_id": template_id}
