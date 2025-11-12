from flask import Flask
from .extensions import db, migrate, jwt, cors
from .views import auth_routes,admin_routes,provider_routes,complaint_routes


def create_app():
    app = Flask(__name__)
    app.config.from_object("app.config.Config")

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app)

    # 🔥 Import all models here so Flask-Migrate detects them
    from app.models import user, provider, subscription, payment, feedback, complaint,notification, admin_setting,provider_hours,provider_images,provider_menu,user_favorites

    app.register_blueprint(auth_routes.bp)
    app.register_blueprint(admin_routes.bp)
    app.register_blueprint(provider_routes.bp)
    app.register_blueprint(complaint_routes.bp)
    @app.route('/')
    def main():
     return "Online City Tiffin Connect Platform — A Smart Food Network by RohitTech Solutions"

    return app