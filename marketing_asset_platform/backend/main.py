from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import assets
import logging

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Marketing Asset Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    # Create tables automatically for local development
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app.include_router(assets.router, prefix="/api/assets")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Marketing Asset Platform API"}
