from fastapi import APIRouter,Request
from controllers import authController
from models.authModel import RegisterUser,LoginUser

router = APIRouter(prefix="/api/v1/auth", tags=['auth'])

@router.post("/register")
async def registerView(data:RegisterUser):
  return await authController.registerController(data)

@router.post("/login")
async def loginView(data:LoginUser):
  return await authController.loginController(data)

@router.get("/profile")
async def profileView(req:Request):
  return {
    "message":"Profile Show Successfully"
  }