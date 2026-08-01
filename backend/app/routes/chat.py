from fastapi import APIRouter
from pydantic import BaseModel

from app.graph.graph import chat_graph

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


class ChatRequest(BaseModel):
    complaint: dict
    message: str


@router.post("/")
def chat(request: ChatRequest):

    result = chat_graph.invoke(
        {
            "complaint": request.complaint,
            "message": request.message,
            "response": "",
        }
    )

    return {
        "reply": result["response"]
    }