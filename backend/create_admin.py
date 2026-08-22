"""
Run this script once to create the first admin account:
  python create_admin.py
"""
from database import SessionLocal
from models.user import User
from auth.security import get_password_hash

db = SessionLocal()

email = "praga@greennest.com"
password = "admin037"
full_name = "GreenNest Admin"

existing = db.query(User).filter(User.email == email).first()
if existing:
    print(f"Admin '{email}' already exists.")
else:
    admin = User(
        full_name=full_name,
        email=email,
        hashed_password=get_password_hash(password),
        is_admin=True,
    )
    db.add(admin)
    db.commit()
    print(f"✅ Admin created!")
    print(f"   Email   : {email}")
    print(f"   Password: {password}")

db.close()
