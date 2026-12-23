from fastapi import APIRouter

router = APIRouter()

@router.get("/api/web/permissions/all")
def list_all_permissions():
    return {"items": []}

@router.get("/api/web/user/role_permissions")
def list_role_permissions(role: str):
    if role == "SUPER_ADMIN":
        return {"permissions": ["read", "write"]}
    return {"permissions": ["read"]}
