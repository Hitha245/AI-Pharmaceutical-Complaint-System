from fastapi import APIRouter
from app.database import cursor

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/")
def dashboard_stats():

    cursor.execute("SELECT COUNT(*) AS total FROM complaints")
    total = cursor.fetchone()["total"]

    cursor.execute(
        "SELECT COUNT(*) AS high FROM complaints WHERE severity='High'"
    )
    high = cursor.fetchone()["high"]

    cursor.execute(
        "SELECT COUNT(*) AS urgent FROM complaints WHERE priority='Urgent'"
    )
    urgent = cursor.fetchone()["urgent"]

    return {
        "total": total,
        "high": high,
        "urgent": urgent
    }