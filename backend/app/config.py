"""
Application configuration module.
Handles environment variables and application settings.
"""

import os
from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # Database settings
    DB_HOST: str = "db"
    DB_PORT: int = 5432
    DB_NAME: str = "organization_db"
    DB_USER: str = "postgres"
    DB_PASSWORD: str = "postgres123"
    
    # Application settings
    APP_NAME: str = "医疗机构管理系统"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False
    
    # CORS settings
    CORS_ORIGINS: list = ["http://localhost:3000", "http://127.0.0.1:3000"]
    
    @property
    def database_url(self) -> str:
        """Construct database URL from components."""
        return f"postgresql://{self.DB_USER}:{self.DB_PASSWORD}@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"
    
    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance."""
    return Settings()
