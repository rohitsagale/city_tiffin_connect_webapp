# Complaint routes makes but testing uncomplete

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.services import complaint_service

bp = Blueprint("complaint", __name__, url_prefix="/complaints")

def get_current_user():
    user_id = get_jwt_identity()
    return User.query.get(user_id)

# -------- Create Complaint --------
@bp.route("/", methods=["POST"])
@jwt_required()
def create_complaint():
    user = get_current_user()
    data = request.json
    complaint = complaint_service.create_complaint(user.id, data)
    return jsonify({"message": "Complaint submitted", "id": complaint.id})

# -------- View My Complaints --------
@bp.route("/my", methods=["GET"])
@jwt_required()
def my_complaints():
    user = get_current_user()
    complaints = complaint_service.get_user_complaints(user.id)
    return jsonify([{
        "id": c.id,
        "subject": c.subject,
        "status": c.status,
        "priority": c.priority
    } for c in complaints])

# -------- Provider View Complaints --------
@bp.route("/provider", methods=["GET"])
@jwt_required()
def provider_complaints():
    user = get_current_user()
    if user.role != "provider":
        return jsonify({"error": "Unauthorized"}), 403
    complaints = complaint_service.get_provider_complaints(user.id)
    return jsonify([{
        "id": c.id,
        "subject": c.subject,
        "status": c.status,
        "priority": c.priority
    } for c in complaints])

# -------- Admin View All Complaints --------
@bp.route("/admin", methods=["GET"])
@jwt_required()
def admin_complaints():
    user = get_current_user()
    if user.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403
    complaints = complaint_service.get_all_complaints()
    return jsonify([{
        "id": c.id,
        "user_id": c.user_id,
        "provider_id": c.provider_id,
        "subject": c.subject,
        "status": c.status,
        "priority": c.priority
    } for c in complaints])

# -------- Admin Update Complaint --------
@bp.route("/admin/<int:complaint_id>", methods=["PUT"])
@jwt_required()
def update_complaint(complaint_id):
    user = get_current_user()
    if user.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403
    data = request.json
    updated = complaint_service.update_complaint_status(
        complaint_id,
        data["status"],
        data.get("admin_notes", ""),
        user.id
    )
    return jsonify({"message": "Complaint updated", "id": updated.id})
