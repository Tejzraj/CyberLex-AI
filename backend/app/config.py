import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = BASE_DIR / '.env'
load_dotenv(dotenv_path=ENV_PATH)

class Settings:
    API_TITLE = 'CyberLex AI Backend'
    API_VERSION = '1.0.0'
    DATABASE_URL = os.getenv('DATABASE_URL', f'sqlite:///{BASE_DIR / "cyberlex.db"}')
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'cyberlex-secret-key')
    JWT_ALGORITHM = os.getenv('JWT_ALGORITHM', 'HS256')
    ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES', '120'))
    FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:5173')
    LOGO_NAME = 'CyberLex AI'

settings = Settings()
