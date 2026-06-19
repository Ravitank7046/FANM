from fastapi import APIRouter,Request,Depends
from controllers import authController
from models import authModel
from middlerwares.VerifyToken import verifyToken

router = APIRouter(prefix="/api/v1/auth", tags=['auth'])

@router.post("/register")
async def registerView(data:authModel.RegisterUser):
  return await authController.registerController(data)

@router.post("/login")
async def loginView(data:authModel.LoginUser):
  return await authController.loginController(data)

@router.get("/profile")
async def profileView(userId = Depends(verifyToken)):
  return await authController.profileController(userId)