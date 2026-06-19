from services import authService
from models import authModel
from fastapi import HTTPException

async def registerController(data:authModel.RegisterUser):
  try:
    res_obj = await authService.registerService(data)
    return res_obj
  except HTTPException:
    raise                                            
  except Exception as e:
    raise HTTPException(status_code=500,detail="Internal Server Error")   

async def loginController(data:authModel.LoginUser):
  try:
    res_obj = await authService.loginService(data)
    return res_obj
  except HTTPException:
    raise                                         
  except Exception as e:
    raise HTTPException(status_code=500,detail="Internal Server Error") 
  
async def profileController(userId:str):
    try:
      res_obj = await authService.profileService(userId)
      return res_obj
    except Exception as e:
      raise HTTPException(status_code=500,detail="Internal Server Error")