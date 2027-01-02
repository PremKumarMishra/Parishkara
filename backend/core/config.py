from pydantic_settings import BaseSettings,SettingsConfigDict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = BASE_DIR / ".env"
class Settings(BaseSettings):
    API_V1_PATH:str = "/api/v1"
    DATABASE_URI:str = "postgresql+asyncpg://postgres:1234@localhost:5432/postgres"
    DB_MAX_RETRY:int = 5
    DB_RETRY_DELAY:float = 1.0
    model_config = SettingsConfigDict(env_file=ENV_PATH,extra="ignore",case_sensitive="allow",env_file_encoding="utf-8")

settings = Settings()
