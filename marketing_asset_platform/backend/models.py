from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Table, Uuid
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from .database import Base

asset_tag_association = Table(
    "asset_tag",
    Base.metadata,
    Column("asset_id", Uuid(as_uuid=True), ForeignKey("assets.id")),
    Column("tag_id", Uuid(as_uuid=True), ForeignKey("tags.id")),
)

class Asset(Base):
    __tablename__ = "assets"
    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    filename = Column(String, index=True)
    url = Column(String)
    format = Column(String)
    size = Column(Integer)
    status = Column(String, default="active")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    tags = relationship("Tag", secondary=asset_tag_association, back_populates="assets", lazy="selectin")

class Tag(Base):
    __tablename__ = "tags"
    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, unique=True, index=True)
    
    assets = relationship("Asset", secondary=asset_tag_association, back_populates="tags")
