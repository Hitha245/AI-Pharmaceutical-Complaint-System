from fastapi import APIRouter
from app.database import cursor

router = APIRouter(prefix="/history", tags=["Complaint History"])


@router.get("/")
def get_history():

    cursor.execute("""
        SELECT *
        FROM complaints
        ORDER BY id DESC
    """)

    complaints = cursor.fetchall()

    return complaints

@router.delete("/{id}")
def delete_complaint(id: int):

    cursor.execute(
        "DELETE FROM complaints WHERE id = %s",
        (id,)
    )

    connection.commit()

    return {
        "message": "Complaint deleted successfully!"
    }
from app.database import connection