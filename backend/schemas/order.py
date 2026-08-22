from pydantic import BaseModel
from typing import List
from datetime import datetime
from schemas.product import ProductResponse
from schemas.user import UserResponse


class OrderItemResponse(BaseModel):
    id: int
    product: ProductResponse
    quantity: int
    price_at_time: float

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: int
    user: UserResponse
    total_amount: float
    status: str
    created_at: datetime
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True
