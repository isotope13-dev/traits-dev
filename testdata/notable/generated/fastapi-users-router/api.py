from fastapi import APIRouter

api_router = APIRouter()
router = APIRouter()
api_router.include_router(router, prefix="/users", tags=["users"])
