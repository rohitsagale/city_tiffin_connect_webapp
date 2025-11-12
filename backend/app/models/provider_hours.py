from app.extensions import db
from datetime import datetime

class ProviderHours(db.Model):
    __tablename__ = "provider_hours"
    id = db.Column(db.Integer, primary_key=True)
    provider_id = db.Column(db.Integer, db.ForeignKey("providers.id", ondelete="CASCADE"), nullable=False)
    day_of_week = db.Column(db.Enum("1", "2", "3", "4", "5", "6", "7"), nullable=False)
    opening_time = db.Column(db.Time)
    closing_time = db.Column(db.Time)
    is_closed = db.Column(db.Boolean, default=False)
    __table_args__ = (
        db.UniqueConstraint("provider_id", "day_of_week", name="unique_provider_day"),
    )
