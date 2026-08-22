import os

SECRET_KEY = os.getenv("SECRET_KEY", "supersecretgreennestkey2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# On Render (cloud), DATABASE_URL env var is not set, so we default to SQLite.
# On your local PC, set DATABASE_URL to your MySQL connection string.
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./greennest.db")
