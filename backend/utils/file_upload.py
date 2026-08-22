import os
import shutil
import uuid
from fastapi import UploadFile, HTTPException

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "images")
ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}


def save_upload_file(upload_file: UploadFile) -> str:
    if upload_file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail="Invalid file type. Only JPEG, PNG, WEBP and GIF allowed.")

    ext = upload_file.filename.rsplit(".", 1)[-1]
    filename = f"{uuid.uuid4().hex}.{ext}"
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    file_location = os.path.join(UPLOAD_DIR, filename)
    with open(file_location, "wb") as f:
        shutil.copyfileobj(upload_file.file, f)

    return f"images/{filename}"
