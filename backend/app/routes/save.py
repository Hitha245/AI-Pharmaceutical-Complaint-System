from fastapi import APIRouter
from app.database import connection, cursor

router = APIRouter(prefix="/save", tags=["Save Complaint"])


@router.post("/")
def save_complaint(data: dict):

    sql = """
    INSERT INTO complaints(
        complaint_source,
        customer_name,
        product_name,
        product_strength,
        batch_number,
        manufacturing_date,
        expiry_date,
        quantity_affected,
        complaint_type,
        complaint_description,
        complaint_date,
        severity,
        priority
    )
    VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
    """

    values = (
        data.get("complaint_source"),
        data.get("customer_name"),
        data.get("product_name"),
        data.get("product_strength"),
        data.get("batch_number"),
        data.get("manufacturing_date"),
        data.get("expiry_date"),
        data.get("quantity_affected"),
        data.get("complaint_type"),
        data.get("complaint_description"),
        data.get("complaint_date"),
        data.get("severity"),
        data.get("priority")
    )

    cursor.execute(sql, values)
    connection.commit()

    return {
        "message": "Complaint saved successfully!"
    }