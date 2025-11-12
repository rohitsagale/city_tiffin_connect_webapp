from app.extensions import db
from datetime import datetime

class Feedback(db.Model):
    __tablename__ = "feedback"
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    provider_id = db.Column(db.Integer, db.ForeignKey("providers.id", ondelete="CASCADE"), nullable=False)
    subscription_id = db.Column(db.Integer, db.ForeignKey("subscriptions.id", ondelete="SET NULL"))
    rating = db.Column(db.Numeric(2, 1), nullable=False)
    comment = db.Column(db.Text)
    food_quality_rating = db.Column(db.Integer)
    delivery_time_rating = db.Column(db.Integer)
    packaging_rating = db.Column(db.Integer)
    is_approved = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
