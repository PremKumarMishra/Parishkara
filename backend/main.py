from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Parishkara",description="Backend Server",version="1.0")
app.add_middleware(CORSMiddleware,allow_credentials=True,allow_methods=["*"],allow_headers=["*"],allow_origins=["*"])
