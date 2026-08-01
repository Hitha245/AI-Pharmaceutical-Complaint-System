from typing import TypedDict


class ComplaintState(TypedDict):
    text: str
    complaint: dict
    message: str
    response: str