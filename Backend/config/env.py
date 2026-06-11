from dotenv import load_dotenv
import os
load_dotenv()
class ENVConfig:
  MONGO_URI = os.getenv("MONGO_URI") 
  MONDO_DB = os.getenv("MONDO_DB") 
  JWT_AUTH_SECRET = os.getenv("JWT_AUTH_SECRET","!@#$%^&*()")
  ALGORITHMS="HS256"
