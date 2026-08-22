from database import SessionLocal
from models.category import Category
from models.product import Product

def seed():
    db = SessionLocal()
    
    # 1. Clear existing products to prevent duplicates
    db.query(Product).delete()
    db.commit()

    # 2. Create Categories
    cats = [
        "Indoor Plants",
        "Outdoor Plants",
        "Flowering Plants",
        "Succulents",
        "Soil",
        "Fertilizers",
        "Gardening Equipment",
        "Pots & Planters",
        "Seeds"
    ]
    cat_objs = {}
    for c in cats:
        existing = db.query(Category).filter(Category.name == c).first()
        if not existing:
            new_cat = Category(name=c, description=f"High quality {c} for your home and garden.")
            db.add(new_cat)
            db.commit()
            db.refresh(new_cat)
            cat_objs[c] = new_cat
        else:
            cat_objs[c] = existing

    # Category Mapping for products
    cat_map = {
        "Indoor": "Indoor Plants",
        "Outdoor": "Outdoor Plants",
        "Succulents": "Succulents",
        "Flowering": "Flowering Plants",
        "Planters": "Pots & Planters"
    }

    # 3. All 36 Products
    products_data = [
      {
        "name": "Monstera Deliciosa",
        "category": "Indoor",
        "price": 899,
        "old_price": 1199,
        "stock": 12,
        "image_url": "images/image1.jpg",
        "description": "A beautiful tropical houseplant with iconic split leaves."
      },
      {
        "name": "Snake Plant",
        "category": "Indoor",
        "price": 599,
        "old_price": 799,
        "stock": 20,
        "image_url": "images/image2.jpg",
        "description": "An easy-care plant perfect for beginners and busy homes."
      },
      {
        "name": "Peace Lily",
        "category": "Indoor",
        "price": 699,
        "old_price": 899,
        "stock": 15,
        "image_url": "images/image3.jpg",
        "description": "Elegant white flowers and lush green leaves for your home."
      },
      {
        "name": "Aloe Vera",
        "category": "Succulents",
        "price": 349,
        "old_price": 449,
        "stock": 30,
        "image_url": "images/image4.jpg",
        "description": "A low-maintenance succulent with useful gel-filled leaves."
      },
      {
        "name": "Jade Plant",
        "category": "Succulents",
        "price": 449,
        "old_price": 599,
        "stock": 18,
        "image_url": "images/image5.jpg",
        "description": "A compact succulent with thick glossy leaves."
      },
      {
        "name": "ZZ Plant",
        "category": "Indoor",
        "price": 999,
        "old_price": 1299,
        "stock": 9,
        "image_url": "images/image6.jpg",
        "description": "A highly durable plant with glossy foliage and minimal watering."
      },
      {
        "name": "Rose Plant",
        "category": "Flowering",
        "price": 549,
        "old_price": 699,
        "stock": 14,
        "image_url": "images/image7.jpg",
        "description": "A colorful flowering plant that adds beauty to gardens."
      },
      {
        "name": "Golden Pothos",
        "category": "Indoor",
        "price": 399,
        "old_price": 499,
        "stock": 25,
        "image_url": "images/image8.jpg",
        "description": "A fast-growing trailing plant with heart-shaped leaves."
      },
      {
        "name": "Rubber Plant",
        "category": "Indoor",
        "price": 1099,
        "old_price": 1399,
        "stock": 8,
        "image_url": "images/image9.jpg",
        "description": "A bold indoor plant with large glossy leaves."
      },
      {
        "name": "Lucky Bamboo",
        "category": "Indoor",
        "price": 299,
        "old_price": 399,
        "stock": 32,
        "image_url": "images/image10.jpg",
        "description": "A compact decorative plant perfect for desks."
      },
      {
        "name": "Areca Palm",
        "category": "Outdoor",
        "price": 1299,
        "old_price": 1599,
        "stock": 6,
        "image_url": "images/image11.jpg",
        "description": "A graceful palm that adds a tropical feel to any space."
      },
      {
        "name": "Echeveria",
        "category": "Succulents",
        "price": 299,
        "old_price": 399,
        "stock": 28,
        "image_url": "images/image12.jpg",
        "description": "A charming rosette-shaped succulent needing little care."
      },
      {
        "name": "Spider Plant",
        "category": "Indoor",
        "price": 399,
        "old_price": 499,
        "stock": 21,
        "image_url": "images/image13.jpg",
        "description": "A classic beginner-friendly plant with arching leaves."
      },
      {
        "name": "Boston Fern",
        "category": "Indoor",
        "price": 499,
        "old_price": 649,
        "stock": 13,
        "image_url": "images/image14.jpg",
        "description": "A lush fern that brings a fresh woodland feeling indoors."
      },
      {
        "name": "Calathea",
        "category": "Indoor",
        "price": 749,
        "old_price": 999,
        "stock": 10,
        "image_url": "images/image15.jpg",
        "description": "A decorative tropical plant with beautifully patterned leaves."
      },
      {
        "name": "Croton",
        "category": "Outdoor",
        "price": 599,
        "old_price": 749,
        "stock": 17,
        "image_url": "images/image16.jpg",
        "description": "A colorful foliage plant with vibrant tropical leaves."
      },
      {
        "name": "Hibiscus",
        "category": "Flowering",
        "price": 649,
        "old_price": 799,
        "stock": 12,
        "image_url": "images/image17.jpg",
        "description": "A tropical flowering favorite with large colorful blooms."
      },
      {
        "name": "Marigold",
        "category": "Flowering",
        "price": 249,
        "old_price": 349,
        "stock": 24,
        "image_url": "images/image18.jpg",
        "description": "Cheerful golden flowers that brighten balconies and gardens."
      },
      {
        "name": "Money Plant",
        "category": "Indoor",
        "price": 299,
        "old_price": 399,
        "stock": 40,
        "image_url": "images/image19.jpg",
        "description": "An easy-care trailing plant loved for its lush green vines."
      },
      {
        "name": "Fiddle Leaf Fig",
        "category": "Indoor",
        "price": 1499,
        "old_price": 1899,
        "stock": 6,
        "image_url": "images/image20.jpg",
        "description": "A statement plant with large sculptural leaves."
      },
      {
        "name": "Aglaonema",
        "category": "Indoor",
        "price": 699,
        "old_price": 899,
        "stock": 16,
        "image_url": "images/image21.jpg",
        "description": "A beautiful low-light plant with colorful foliage."
      },
      {
        "name": "Dracaena",
        "category": "Indoor",
        "price": 899,
        "old_price": 1099,
        "stock": 9,
        "image_url": "images/image22.jpg",
        "description": "A striking indoor plant with tall elegant foliage."
      },
      {
        "name": "String of Pearls",
        "category": "Succulents",
        "price": 549,
        "old_price": 699,
        "stock": 15,
        "image_url": "images/image23.jpg",
        "description": "A unique trailing succulent with pearl-shaped leaves."
      },
      {
        "name": "Haworthia",
        "category": "Succulents",
        "price": 349,
        "old_price": 449,
        "stock": 23,
        "image_url": "images/image24.jpg",
        "description": "A compact succulent ideal for desks and small spaces."
      },
      {
        "name": "Lavender",
        "category": "Flowering",
        "price": 449,
        "old_price": 599,
        "stock": 18,
        "image_url": "images/image25.jpg",
        "description": "Fragrant purple blooms that add a calming touch."
      },
      {
        "name": "Terracotta Planter",
        "category": "Planters",
        "price": 349,
        "old_price": 449,
        "stock": 30,
        "image_url": "images/image26.jpg",
        "description": "Classic terracotta planter with a natural earthy finish."
      },
      {
        "name": "Ceramic Planter",
        "category": "Planters",
        "price": 499,
        "old_price": 649,
        "stock": 22,
        "image_url": "images/image27.jpg",
        "description": "A modern ceramic planter for stylish plant displays."
      },
      {
        "name": "Concrete Planter",
        "category": "Planters",
        "price": 699,
        "old_price": 849,
        "stock": 12,
        "image_url": "images/image28.jpg",
        "description": "Minimal concrete planter with a modern earthy appearance."
      },
      {
        "name": "Hanging Planter",
        "category": "Planters",
        "price": 599,
        "old_price": 749,
        "stock": 14,
        "image_url": "images/image29.jpg",
        "description": "A beautiful hanging planter for balconies and windows."
      },
      {
        "name": "Plant Mister",
        "category": "Planters",
        "price": 249,
        "old_price": 299,
        "stock": 35,
        "image_url": "images/image30.jpg",
        "description": "Fine-mist spray bottle for gentle plant hydration."
      },
      {
        "name": "Soil Scoop",
        "category": "Planters",
        "price": 199,
        "old_price": 249,
        "stock": 40,
        "image_url": "images/image31.jpg",
        "description": "Compact gardening scoop for repotting and soil handling."
      },
      {
        "name": "Gardening Gloves",
        "category": "Planters",
        "price": 299,
        "old_price": 399,
        "stock": 50,
        "image_url": "images/image32.jpg",
        "description": "Comfortable protective gloves for everyday gardening."
      },
      {
        "name": "Pruning Shears",
        "category": "Planters",
        "price": 399,
        "old_price": 499,
        "stock": 27,
        "image_url": "images/image33.jpg",
        "description": "Sharp compact shears for pruning and plant maintenance."
      },
      {
        "name": "Watering Can",
        "category": "Planters",
        "price": 699,
        "old_price": 899,
        "stock": 19,
        "image_url": "images/image34.jpg",
        "description": "Stylish watering can designed for easy indoor and outdoor care."
      },
      {
        "name": "Garden Tool Set",
        "category": "Planters",
        "price": 899,
        "old_price": 1199,
        "stock": 13,
        "image_url": "images/image35.jpg",
        "description": "A complete basic tool kit for home gardening."
      },
      {
        "name": "Plant Care Kit",
        "category": "Planters",
        "price": 999,
        "old_price": 1299,
        "stock": 10,
        "image_url": "images/image36.jpg",
        "description": "An all-in-one kit for keeping your plants happy and healthy."
      }
    ]

    for p in products_data:
        target_cat = cat_map.get(p["category"], p["category"])
        new_prod = Product(
            name=p["name"],
            category_id=cat_objs[target_cat].id,
            price=p["price"],
            old_price=p["old_price"],
            stock=p["stock"],
            image_url=p["image_url"],
            description=p["description"]
        )
        db.add(new_prod)
    
    db.commit()
    print("Database successfully seeded with all categories and products!")
    db.close()

if __name__ == "__main__":
    seed()
