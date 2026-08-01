import os
import json

from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

MODEL = os.getenv("MODEL_NAME")


def extract_complaint_details(text: str):
    prompt = f"""
You are an AI assistant for a Pharmaceutical Quality Management System (QMS).

Extract the complaint details from the text below.

Return ONLY valid JSON.

Required JSON format:

{{
  "complaint_source": "",
  "customer_name": "",
  "product_name": "",
  "product_strength": "",
  "batch_number": "",
  "manufacturing_date": "",
  "expiry_date": "",
  "quantity_affected": "",
  "complaint_type": "",
  "complaint_description": "",
  "complaint_date": "",
  "severity": "",
  "priority": ""
}}

Complaint Text:

{text}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": "You are an expert pharmaceutical complaint extraction assistant. Always return ONLY valid JSON."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    result = response.choices[0].message.content.strip()

    if result.startswith("```"):
        result = result.replace("```json", "")
        result = result.replace("```", "")
        result = result.strip()

    return json.loads(result)