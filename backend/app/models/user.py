from app.extensions import db
from datetime import datetime

class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(100), nullable=False)
    middle_name = db.Column(db.String(100))
    last_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    address = db.Column(db.Text)
    profile_image = db.Column(db.String(500))
    role = db.Column(db.Enum("user", "provider", "admin"), default="user")
    is_active = db.Column(db.Boolean, default=True)
    email_verified = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship with Provider if user is a provider
    provider_profile = db.relationship('Provider', backref='user', uselist=False, cascade='all, delete-orphan')

    def get_full_name(self):
        """Helper method to get full name"""
        if self.middle_name:
            return f"{self.first_name} {self.middle_name} {self.last_name}"
        return f"{self.first_name} {self.last_name}"

    @classmethod
    def create_from_full_name(cls, **kwargs):
        """Create a user from full_name (for backward compatibility)"""
        full_name = kwargs.pop('full_name', None)
        if full_name is not None:
            first_name, middle_name, last_name = cls.split_full_name(full_name)
            kwargs['first_name'] = first_name
            kwargs['middle_name'] = middle_name
            kwargs['last_name'] = last_name
        return cls(**kwargs)

    @staticmethod
    def split_full_name(full_name):
        """Split full name into first, middle, and last"""
        parts = full_name.strip().split()
        if len(parts) == 0:
            return "", None, ""
        elif len(parts) == 1:
            return parts[0], None, parts[0]
        elif len(parts) == 2:
            return parts[0], None, parts[1]
        else:
            first = parts[0]
            middle = ' '.join(parts[1:-1])
            last = parts[-1]
            return first, middle, last