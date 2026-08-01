from dotenv import load_dotenv
from langchain_groq import ChatGroq
import os

from .state import ComplaintState
from app.services.groq_service import extract_complaint_details

load_dotenv()

llm = ChatGroq(
    model=os.getenv("MODEL_NAME"),
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.3,
)


def extract_node(state: ComplaintState):
    complaint = extract_complaint_details(state["text"])
    state["complaint"] = complaint
    return state


def validate_node(state: ComplaintState):
    complaint = state["complaint"]

    required_fields = [
        "complaint_source",
        "customer_name",
        "product_name",
        "product_strength",
        "batch_number",
        "manufacturing_date",
        "expiry_date",
        "quantity_affected",
        "complaint_type",
        "complaint_description",
        "complaint_date",
        "severity",
        "priority",
    ]

    for field in required_fields:
        complaint.setdefault(field, "")

    state["complaint"] = complaint
    return state


def chat_node(state: ComplaintState):
    prompt = f"""
You are an AI pharmaceutical complaint assistant.

Complaint Details:

{state['complaint']}

User Question:

{state['message']}

Answer professionally in 2-5 sentences.
"""

    response = llm.invoke(prompt)

    state["response"] = response.content

    return state