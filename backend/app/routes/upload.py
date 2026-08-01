from fastapi import APIRouter, UploadFile, File
import os
import shutil

from app.services.pdf_service import extract_text_from_pdf
from app.graph.graph import extract_graph

router = APIRouter(prefix="/upload", tags=["Upload"])

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/")
async def upload_pdf(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Step 1: Extract text from PDF
    extracted_text = extract_text_from_pdf(file_path)

    # Step 2: Run LangGraph workflow
    result = extract_graph.invoke(
        {
            "text": extracted_text,
            "complaint": {},
            "message": "",
            "response": "",
        }
    )

    return result["complaint"]