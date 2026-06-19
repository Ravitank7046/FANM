from fastapi import Request,HTTPException
import jwt
from config.env import ENVConfig

def verifyToken(req:Request):
  authorization = req.headers.get("Authorization","")
  if not authorization or not authorization.startswith("Bearer "):
    raise HTTPException(401,"Please Login First")
  token = authorization.split(" ")[1]
  if not token:
    raise HTTPException(401,"Please Provide valid Token")

  try:
    payload = jwt.decode(token,ENVConfig.JWT_AUTH_SECRET,algorithms=[ENVConfig.ALGORITHMS]) 
    return payload['user_id']
  except Exception as e:
    raise HTTPException(401,f"{e}")