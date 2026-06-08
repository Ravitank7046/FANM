from dotenv import load_dotenv
import os
load_dotenv()
class ENVConfig:
  MONGO_URI = os.getenv("MONGO_URI") 
  MONDO_DB = os.getenv("MONDO_DB") 
