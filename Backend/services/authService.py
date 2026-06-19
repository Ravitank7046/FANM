from config.db import user_collection
from models import authModel
from fastapi.exceptions import HTTPException
import bcrypt
import jwt
from datetime import datetime,timedelta,timezone
from config.env import ENVConfig
import bson

async def registerService(data:authModel.RegisterUser):
  check_exist = await user_collection.find_one({"email":data.email.lower()})
  if check_exist:
    raise HTTPException(status_code=400,detail="User Already Exists")
  salt = bcrypt.gensalt()
  hash_string = bcrypt.hashpw(data.password.encode(),salt).decode()
  user_data = data.model_dump()
  user_data['password'] = hash_string
  doc = await user_collection.insert_one(user_data)
  token = jwt.encode({
    "user_id":str(doc.inserted_id),
    "exp":datetime.utcnow()+timedelta(days=10),
    "iat":datetime.utcnow()
  },ENVConfig.JWT_AUTH_SECRET,algorithm=ENVConfig.ALGORITHMS)
  return {
    "message":"User Register Successfully",
    "token":token
  }


async def loginService(data:authModel.LoginUser):
  check_exist = await user_collection.find_one({"email":data.email.lower()})
  if not check_exist:
    raise HTTPException(status_code=400,detail="Invalid credential")
  is_match = bcrypt.checkpw(data.password.encode(),check_exist['password'].encode())
  if not is_match:
    raise HTTPException(status_code=400,detail="Invalid credential")
  token = jwt.encode({
    "user_id":str(check_exist['_id']),
    "exp":datetime.now(timezone.utc)+timedelta(days=10),
    "iat":datetime.now(timezone.utc)
  },ENVConfig.JWT_AUTH_SECRET,algorithm=ENVConfig.ALGORITHMS)
  return {
    "message":"Login Successfully",
    "token":token
  }

async def profileService(userId:str):
  check_exist = await user_collection.find_one(bson.ObjectId(userId))
  if not check_exist:
    raise HTTPException(404,"User Not Found")
  del check_exist['password'] 
  check_exist['_id'] = str(check_exist['_id'])
  return check_exist
