from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

# Import DB engine and Base to auto-create tables
from database import engine
import models  # registers all models with Base

from database import Base
Base.metadata.create_all(bind=engine)

# Import all routers
from routes.auth import router as auth_router
from routes.public import router as public_router
from routes.customer import router as customer_router
from routes.admin import router as admin_router

app = FastAPI(
    title="GreenNest API",
    description="Backend API for GreenNest Plant E-Commerce",
    version="1.0.0",
)

# ─── CORS — allow the frontend to call the API ───────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # In production, replace * with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Serve product images as static files ────────────────────
IMAGES_DIR = os.path.join(os.path.dirname(__file__), "..", "images")
os.makedirs(IMAGES_DIR, exist_ok=True)
app.mount("/images", StaticFiles(directory=IMAGES_DIR), name="images")

# ─── Register all routers ────────────────────────────────────
app.include_router(auth_router)
app.include_router(public_router)
app.include_router(customer_router)
app.include_router(admin_router)


@app.get("/")
def root():
    return {
        "message": "GreenNest API is running!",
        "docs": "/docs",
        "redoc": "/redoc",
    }
