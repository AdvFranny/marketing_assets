import cloudinary
import cloudinary.uploader
import os

CLOUDINARY_URL = os.getenv("CLOUDINARY_URL")

if CLOUDINARY_URL:
    cloudinary.config()

def upload_file_to_cloudinary(file_bytes: bytes, filename: str):
    """
    In a real implementation, this would push stream or bytes to Cloudinary.
    For local development, we return a mocked URL if CLOUDINARY_URL is missing.
    """
    if not CLOUDINARY_URL:
        # Mocking for immediate development
        return f"https://res.cloudinary.com/demo/image/upload/sample_{filename}"
    
    # Real implementation placeholder
    response = cloudinary.uploader.upload(file_bytes, folder="marketing_assets")
    return response.get("secure_url")
