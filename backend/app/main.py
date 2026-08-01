from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.save import router as save_router
from app.routes.history import router as history_router
from app.routes.dashboard import router as dashboard_router

from app.routes.complaints import router as complaint_router
from app.routes.upload import router as upload_router
from app.routes.chat import router as chat_router

# Create FastAPI app
app = FastAPI(title="AI Complaint Management API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(complaint_router)
app.include_router(upload_router)
app.include_router(chat_router)
app.include_router(save_router)
app.include_router(history_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {"message": "Backend is running successfully"}