from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.services import admin_service

bp = Blueprint("admin", __name__, url_prefix="/admin")

def is_admin():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    return user and user.role == "admin"

@bp.route("/approve-provider/<int:provider_id>", methods=["POST"])
@jwt_required()
def approve_provider(provider_id):
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403
    success = admin_service.approve_provider(provider_id)
    return jsonify({"message": "Provider approved" if success else "Provider not found"})


@bp.route("/users", methods=["GET"])
@jwt_required()
def list_users():
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403

    users = admin_service.get_all_users()
    return jsonify([
        {"id": u.id, "email": u.email, "role": u.role} 
        for u in users
    ])




@bp.route("/providers", methods=["GET"])
@jwt_required()
def list_providers():
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403
    providers = admin_service.get_all_providers()
    return jsonify([{"id": p.id, "business_name": p.business_name, "approved": p.is_approved} for p in providers])



@bp.route("/complaints", methods=["GET"])
@jwt_required()
def list_complaints():
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403
    complaints = admin_service.get_all_complaints()
    return jsonify([{"id": c.id, "subject": c.subject, "status": c.status} for c in complaints])


@bp.route("/feedback", methods=["GET"])
@jwt_required()
def list_feedback():
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403
    feedbacks = admin_service.get_all_feedback()
    return jsonify([{"id": f.id, "rating": float(f.rating), "comment": f.comment} for f in feedbacks])


@bp.route("/settings", methods=["POST"])
@jwt_required()
def update_settings():
    if not is_admin():
        return jsonify({"error": "Unauthorized"}), 403
    data = request.json
    setting = admin_service.update_setting(data["key"], data["value"])
    return jsonify({"key": setting.setting_key, "value": setting.setting_value})
