from services.authService import registerService,loginService
from models.authModel import RegisterUser,LoginUser
from fastapi import HTTPException

async def registerController(data:RegisterUser):
  try:
    res_obj = await registerService(data)
    return res_obj
  except HTTPException:
    raise                                            
  except Exception as e:
    raise HTTPException(status_code=500,detail=f'{e}')   

async def loginController(data:LoginUser):
  try:
    res_obj = await loginService(data)
    return res_obj
  except HTTPException:
    raise                                         
  except Exception as e:
    raise HTTPException(status_code=500,detail=f'{e}') 
