from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.user import User
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token,get_jwt

bp = Blueprint("auth", __name__, url_prefix="/auth")




# For admin creation (only one allowed)
@bp.route('/api/admin/create', methods=['POST'])
def create_admin():
    data = request.json
       
    # Check if an admin already exists
    existing_admin = User.query.filter_by(role="admin").first()
    if existing_admin:
        return jsonify({"error": "Admin account already exists. Only one admin allowed."}), 403
    
    # Create new admin
    user = User(
        email=data["email"],
        password_hash=generate_password_hash(data["password"]),
        first_name=data["first_name"],
        last_name=data["last_name"],
        middle_name=data.get("middle_name"),
        role="admin"
    )
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({"message": "Admin created successfully"}), 201


def is_admin():
    claims = get_jwt()
    return claims.get("role") == "admin"



# user and provider register api
@bp.route("/register", methods=["POST"])
def register():
    data = request.json

    user = User.create_from_full_name(
        email=data["email"],
        password_hash=generate_password_hash(data["password"]),
        full_name=data["full_name"],
        role=data.get("role", "user")
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"}), 201



# Login Route
@bp.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(email=data["email"]).first()

    if user and check_password_hash(user.password_hash, data["password"]):
        token = create_access_token(
            identity=str(user.id),  # ✅ convert to string
            additional_claims={"role": user.role}  # ✅ add role safely
        )
        return jsonify({"access_token": token, "role": user.role}), 200

    return jsonify({"error": "Invalid credentials"}), 401



# @bp.route("/login", methods=["POST"])
# def login():
#     data = request.json
#     user = User.query.filter_by(email=data["email"]).first()
#     if user and check_password_hash(user.password_hash, data["password"]):
#         token = create_access_token(identity=user.id)
#         return jsonify({"access_token": token, "role": user.role}), 200
#     return jsonify({"error": "Invalid credentials"}), 401