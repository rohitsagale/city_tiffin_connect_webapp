from app.extensions import db
from datetime import datetime

class ProviderMenu(db.Model):
    __tablename__ = "provider_menus"
    id = db.Column(db.Integer, primary_key=True)
    provider_id = db.Column(db.Integer, db.ForeignKey("providers.id", ondelete="CASCADE"), nullable=False)
    day_of_week = db.Column(db.Enum("1", "2", "3", "4", "5", "6", "7"), nullable=False)
    meal_type = db.Column(db.Enum("breakfast", "lunch", "dinner"), nullable=False)
    items = db.Column(db.Text, nullable=False)
    price = db.Column(db.Numeric(10, 2))
    is_available = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    __table_args__ = (
        db.UniqueConstraint("provider_id", "day_of_week", "meal_type", name="unique_menu_entry"),
    )
