from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Query
from sqlalchemy.orm import Session
from sqlalchemy.sql import func
from typing import List, Optional
from database import get_db
from models.user import User
from models.product import Product
from models.category import Category
from models.order import Order
from schemas.product import ProductCreate, ProductUpdate, ProductResponse
from schemas.category import CategoryCreate, CategoryResponse
from schemas.user import UserResponse, UserCreate, Token, LoginRequest
from schemas.order import OrderResponse
from auth.dependencies import get_current_admin_user
from auth.security import get_password_hash, verify_password, create_access_token
from utils.file_upload import save_upload_file

router = APIRouter(prefix="/api/admin", tags=["Admin"])


# ─── Admin Login ─────────────────────────────────────────────
@router.post("/login", response_model=Token)
def admin_login(credentials: LoginRequest, db: Session = Depends(get_db)):
    """Separate admin login endpoint."""
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    if not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    token = create_access_token(data={"sub": user.email})
    return {"access_token": token, "token_type": "bearer"}


# ─── Dashboard Stats ─────────────────────────────────────────
@router.get("/dashboard/stats")
def get_stats(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    """Return dashboard summary statistics."""
    customers_count = db.query(User).filter(User.is_admin == False).count()
    products_count = db.query(Product).count()
    orders_count = db.query(Order).count()
    revenue = db.query(func.sum(Order.total_amount)).scalar() or 0.0

    # Low stock items (stock <= 10)
    low_stock = db.query(Product).filter(Product.stock <= 10).order_by(Product.stock.asc()).limit(5).all()
    low_stock_data = [
        {
            "id": p.id,
            "name": p.name,
            "stock": p.stock,
            "price": p.price,
            "image_url": p.image_url
        }
        for p in low_stock
    ]

    # Recent orders (latest 5)
    recent_orders = db.query(Order).order_by(Order.created_at.desc()).limit(5).all()
    recent_orders_data = [
        {
            "id": o.id,
            "user_name": o.user.full_name if o.user else "Guest",
            "user_email": o.user.email if o.user else "",
            "total_amount": o.total_amount,
            "status": o.status,
            "created_at": o.created_at.isoformat() if o.created_at else ""
        }
        for o in recent_orders
    ]

    return {
        "total_customers": customers_count,
        "total_products": products_count,
        "total_orders": orders_count,
        "total_revenue": round(revenue, 2),
        "low_stock_products": low_stock_data,
        "recent_orders": recent_orders_data
    }


# ─── Products ────────────────────────────────────────────────
@router.get("/products", response_model=List[ProductResponse])
def get_products(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    return db.query(Product).all()


@router.post("/products", response_model=ProductResponse, status_code=201)
def create_product(
    product: ProductCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    new_product = Product(**product.model_dump())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product


@router.put("/products/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    update: ProductUpdate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(product, field, value)
    db.commit()
    db.refresh(product)
    return product


@router.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return {"detail": "Product deleted"}


@router.post("/products/upload-image")
def upload_product_image(
    file: UploadFile = File(...),
    current_admin: User = Depends(get_current_admin_user),
):
    """Upload a product image; returns the URL to store in image_url."""
    url = save_upload_file(file)
    return {"url": url}


# ─── Categories ──────────────────────────────────────────────
@router.get("/categories", response_model=List[CategoryResponse])
def get_categories(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    return db.query(Category).all()


@router.post("/categories", response_model=CategoryResponse, status_code=201)
def create_category(
    category: CategoryCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    existing = db.query(Category).filter(Category.name == category.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")
    new_cat = Category(**category.model_dump())
    db.add(new_cat)
    db.commit()
    db.refresh(new_cat)
    return new_cat


@router.put("/categories/{category_id}", response_model=CategoryResponse)
def update_category(
    category_id: int,
    category: CategoryCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    cat.name = category.name
    cat.description = category.description
    db.commit()
    db.refresh(cat)
    return cat


@router.delete("/categories/{category_id}")
def delete_category(
    category_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    db.delete(cat)
    db.commit()
    return {"detail": "Category deleted"}


# ─── Users ───────────────────────────────────────────────────
@router.get("/users", response_model=List[UserResponse])
def get_users(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    return db.query(User).all()


@router.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.is_admin:
        raise HTTPException(status_code=400, detail="Cannot delete admin user")
    db.delete(user)
    db.commit()
    return {"detail": "User deleted"}


# ─── Orders ──────────────────────────────────────────────────
@router.get("/orders", response_model=List[OrderResponse])
def get_all_orders(
    status: Optional[str] = None,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    query = db.query(Order)
    if status:
        query = query.filter(Order.status == status)
    return query.order_by(Order.created_at.desc()).all()


@router.put("/orders/{order_id}/status")
def update_order_status(
    order_id: int,
    status: str = Query(..., description="New status: Pending, Shipped, Delivered, Cancelled"),
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    valid_statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"]
    if status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Status must be one of: {valid_statuses}")
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = status
    db.commit()
    return {"detail": f"Order #{order_id} status updated to '{status}'"}


# ─── Create Admin User ───────────────────────────────────────
@router.post("/create-admin", response_model=UserResponse, status_code=201)
def create_admin_user(
    user: UserCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db),
):
    """Create another admin user (only existing admins can do this)."""
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    new_admin = User(
        full_name=user.full_name,
        email=user.email,
        hashed_password=get_password_hash(user.password),
        is_admin=True,
    )
    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)
    return new_admin
