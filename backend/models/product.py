from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), index=True)
    category_id = Column(Integer, ForeignKey("categories.id"))
    description = Column(String(1000))
    price = Column(Float)
    old_price = Column(Float, nullable=True)
    stock = Column(Integer, default=0)
    image_url = Column(String(255))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    category = relationship("Category")
