from pydantic import BaseModel,Field,EmailStr,field_validator
from typing import Union,Optional
from enum import Enum
from datetime import datetime

class RoleEnum(str,Enum):
  seller = "seller"
  buyer = "buyer"
class User(BaseModel):
  name:str = Field(...)
  email:EmailStr = Field(...)
  password:str = Field(...,min_length=6)
  create_at:datetime = Field(default_factory=datetime.now)
  update_at:datetime = Field(default_factory=datetime.now)
  role:Optional[RoleEnum] = Field(default=RoleEnum.buyer)

  @field_validator('name')
  def validate_name(cls,value):
    if len(value)<3:
      raise ValueError("Name must be grater than 3 Characters")
    return value

class RegisterUser(User):
  pass

class LoginUser(BaseModel):
  email:EmailStr = Field(...)
  password:str = Field(...,min_length=6)