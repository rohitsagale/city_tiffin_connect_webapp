from app.models.complaint import Complaint
from app.extensions import db
from datetime import datetime

def create_complaint(user_id, data):
    complaint = Complaint(
        user_id=user_id,
        provider_id=data.get("provider_id"),
        subscription_id=data.get("subscription_id"),
        type=data["type"],
        subject=data["subject"],
        description=data["description"],
        priority=data.get("priority", "medium"),
        expected_resolution=data.get("expected_resolution")
    )
    db.session.add(complaint)
    db.session.commit()
    return complaint

def get_user_complaints(user_id):
    return Complaint.query.filter_by(user_id=user_id).all()

def get_provider_complaints(provider_id):
    return Complaint.query.filter_by(provider_id=provider_id).all()

def get_all_complaints():
    return Complaint.query.all()

def update_complaint_status(complaint_id, status, admin_notes, resolved_by):
    complaint = Complaint.query.get(complaint_id)
    if complaint:
        complaint.status = status
        complaint.admin_notes = admin_notes
        complaint.resolved_by = resolved_by
        complaint.resolved_at = datetime.utcnow()
        db.session.commit()
    return complaint
