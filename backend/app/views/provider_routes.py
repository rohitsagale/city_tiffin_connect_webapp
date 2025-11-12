from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.models.provider import Provider
from app.services import provider_service
from app.extensions import db

bp = Blueprint("provider", __name__, url_prefix="/provider")

def is_provider():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    return user and user.role == "provider"


# Provide profile created api    okay woring done
@bp.route("/profile", methods=["POST"])
@jwt_required()
def create_or_update_profile():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403

    user_id = get_jwt_identity()
    data = request.json

    provider = Provider.query.filter_by(user_id=user_id).first()

    if provider:
        # Update existing provider
        for key, value in data.items():
            if hasattr(provider, key):
                setattr(provider, key, value)
        db.session.commit()
        return jsonify({"message": "Profile updated", "owner_name": provider.get_owner_full_name()})
    else:
        # Create new provider
        provider = Provider(user_id=user_id, **data)
        db.session.add(provider)
        db.session.commit()
        return jsonify({"message": "Profile created", "owner_name": provider.get_owner_full_name()})



# --------  Profile --------  okay working done
@bp.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    user_id = get_jwt_identity()
    provider = provider_service.get_provider_by_user(user_id)
    return jsonify({
        "business_name": provider.business_name,
        "owner_name": provider.get_owner_full_name(),
        "description": provider.description,
        "cuisine_type": provider.cuisine_type,
        "price_range": provider.price_range,
        "service_areas": provider.service_areas,
        "delivery_time": provider.delivery_time
    })


@bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_profile():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    user_id = get_jwt_identity()
    provider = provider_service.get_provider_by_user(user_id)
    data = request.json
    updated = provider_service.update_provider_profile(provider, data)
    return jsonify({"message": "Profile updated", "owner_name": updated.get_owner_full_name()})

# -------- Menus --------
@bp.route("/menus", methods=["GET"])
@jwt_required()
def get_menus():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    menus = provider_service.get_provider_menus(provider.id)
    return jsonify([{
        "day": m.day_of_week,
        "meal": m.meal_type,
        "items": m.items,
        "price": float(m.price)
    } for m in menus])

@bp.route("/menus", methods=["POST"])
@jwt_required()
def add_menu():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    data = request.json
    menu = provider_service.add_provider_menu(provider.id, data)
    return jsonify({"message": "Menu added", "id": menu.id})

# -------- Subscriptions --------
@bp.route("/subscriptions", methods=["GET"])
@jwt_required()
def get_subscriptions():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    subs = provider_service.get_provider_subscriptions(provider.id)
    return jsonify([{
        "user_id": s.user_id,
        "plan": s.plan_type,
        "status": s.status,
        "start": s.start_date,
        "end": s.end_date
    } for s in subs])

# -------- Feedback --------
@bp.route("/feedback", methods=["GET"])
@jwt_required()
def get_feedback():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    feedbacks = provider_service.get_provider_feedback(provider.id)
    return jsonify([{
        "rating": float(f.rating),
        "comment": f.comment,
        "user_id": f.user_id
    } for f in feedbacks])

# -------- Complaints --------
@bp.route("/complaints", methods=["GET"])
@jwt_required()
def get_complaints():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    complaints = provider_service.get_provider_complaints(provider.id)
    return jsonify([{
        "subject": c.subject,
        "status": c.status,
        "description": c.description
    } for c in complaints])

# -------- Dashboard --------
@bp.route("/dashboard", methods=["GET"])
@jwt_required()
def get_dashboard():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    stats = provider_service.get_provider_dashboard(provider.id)
    return jsonify(stats)

# ========================================================


# -------- Provider Hours --------
@bp.route("/hours", methods=["GET"])
@jwt_required()
def get_hours():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    hours = provider_service.get_provider_hours(provider.id)
    return jsonify([{
        "day": h.day_of_week,
        "open": str(h.opening_time),
        "close": str(h.closing_time),
        "closed": h.is_closed
    } for h in hours])



@bp.route("/hours", methods=["POST"])
@jwt_required()
def set_hours():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403

    provider = provider_service.get_provider_by_user(get_jwt_identity())
    data = request.json

    provider_service.set_provider_hours(provider.id, data)

    return jsonify({"message": "Hours updated"})




# -------- Provider Images --------
@bp.route("/images", methods=["GET"])
@jwt_required()
def get_images():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    images = provider_service.get_provider_images(provider.id)
    return jsonify([{
        "url": img.image_url,
        "type": img.image_type,
        "primary": img.is_primary
    } for img in images])

@bp.route("/images", methods=["POST"])
@jwt_required()
def add_image():
    if not is_provider():
        return jsonify({"error": "Unauthorized"}), 403
    provider = provider_service.get_provider_by_user(get_jwt_identity())
    data = request.json
    image = provider_service.add_provider_image(provider.id, data)
    return jsonify({"message": "Image added", "id": image.id})