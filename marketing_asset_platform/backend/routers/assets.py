from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from ..database import get_db
from ..models import Asset, Tag
from ..schemas import AssetOut

router = APIRouter(tags=["Assets"])

@router.post("/upload", response_model=AssetOut)
async def upload_asset(file: UploadFile = File(...), db: AsyncSession = Depends(get_db)):
    # Mock upload logic (Cloudinary integration will go here)
    mock_url = f"https://res.cloudinary.com/demo/image/upload/sample_{file.filename}"
    mock_format = file.filename.split('.')[-1]
    
    new_asset = Asset(
        filename=file.filename,
        url=mock_url,
        format=mock_format,
        size=1024, # mock size
    )
    db.add(new_asset)
    
    # Mock auto-tagging logic
    mock_tags = ["marketing", mock_format]
    for tag_name in mock_tags:
        result = await db.execute(select(Tag).where(Tag.name == tag_name))
        tag = result.scalars().first()
        if not tag:
            tag = Tag(name=tag_name)
            db.add(tag)
        new_asset.tags.append(tag)
        
    await db.commit()
    await db.refresh(new_asset)
    return new_asset

@router.get("/", response_model=List[AssetOut])
async def list_assets(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Asset))
    assets = result.scalars().all()
    return assets
