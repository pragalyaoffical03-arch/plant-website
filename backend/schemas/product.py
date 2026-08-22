from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from schemas.category import CategoryResponse


class ProductCreate(BaseModel):
    name: str
    category_id: int
    description: str
    price: float
    old_price: Optional[float] = None
    stock: int = 0
    image_url: str


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category_id: Optional[int] = None
    description: Optional[str] = None
    price: Optional[float] = None
    old_price: Optional[float] = None
    stock: Optional[int] = None
    image_url: Optional[str] = None


class ProductResponse(BaseModel):
    id: int
    name: str
    category_id: int
    description: str
    price: float
    old_price: Optional[float] = None
    stock: int
    image_url: str
    created_at: datetime
    category: Optional[CategoryResponse] = None

    class Config:
        from_attributes = True
