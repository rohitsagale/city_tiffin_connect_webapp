from app.extensions import db
from datetime import datetime

class ProviderImage(db.Model):
    __tablename__ = "provider_images"
    id = db.Column(db.Integer, primary_key=True)
    provider_id = db.Column(db.Integer, db.ForeignKey("providers.id", ondelete="CASCADE"), nullable=False)
    image_url = db.Column(db.String(500), nullable=False)
    image_type = db.Column(db.Enum("gallery", "food", "kitchen", "license"), nullable=False)
    is_primary = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
