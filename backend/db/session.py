from sqlalchemy import *
from sqlalchemy.ext.asyncio import create_async_engine,AsyncSession,async_sessionmaker
from core.config import settings
from typing import AsyncGenerator

#Database Engine
engine = create_async_engine(settings.DATABASE_URI,pool_size=10,pool_pre_ping=True,max_overflow=20,echo=True)

#Database Session
AsyncLocalSession = async_sessionmaker(engine,class_=AsyncSession,expire_on_commit=False)

async def get_db() -> AsyncGenerator[AsyncSession,None]:
    async with AsyncLocalSession() as session:
        try:
            yield session
            await session.commit()
        except:
            await session.rollback()
            raise