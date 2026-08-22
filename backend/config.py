import os

SECRET_KEY = os.getenv("SECRET_KEY", "supersecretgreennestkey2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Change the password if your MySQL has one, e.g. mysql+pymysql://root:mypassword@localhost/greennest
DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:root@localhost/greennest")
