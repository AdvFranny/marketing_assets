from pydantic import BaseModel, ConfigDict
import uuid
from datetime import datetime
from typing import List, Optional

class TagBase(BaseModel):
    name: str

class TagOut(TagBase):
    id: uuid.UUID
    model_config = ConfigDict(from_attributes=True)

class AssetBase(BaseModel):
    filename: str
    url: str
    format: str
    size: int
    status: str = "active"

class AssetCreate(AssetBase):
    pass

class AssetOut(AssetBase):
    id: uuid.UUID
    created_at: datetime
    tags: List[TagOut] = []
    model_config = ConfigDict(from_attributes=True)
