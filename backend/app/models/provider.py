from app.extensions import db
from datetime import datetime

class Provider(db.Model):
    __tablename__ = "providers"
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    business_name = db.Column(db.String(255), nullable=False)
    owner_first_name = db.Column(db.String(100), nullable=False)
    owner_middle_name = db.Column(db.String(100))
    owner_last_name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    cuisine_type = db.Column(db.String(100), nullable=False)
    experience_years = db.Column(db.Integer)
    fssai_license = db.Column(db.String(100))
    price_range = db.Column(db.String(50))
    service_areas = db.Column(db.Text)
    delivery_time = db.Column(db.String(50))
    is_approved = db.Column(db.Boolean, default=False)
    is_featured = db.Column(db.Boolean, default=False)
    overall_rating = db.Column(db.Numeric(3, 2), default=0.00)
    total_ratings = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def get_owner_full_name(self):
        """Helper method to get owner's full name"""
        if self.owner_middle_name:
            return f"{self.owner_first_name} {self.owner_middle_name} {self.owner_last_name}"
        return f"{self.owner_first_name} {self.owner_last_name}"