from app.models.provider import Provider
from app.models.user import User
from app.models.provider_hours import ProviderHours
from app.models.provider_images import ProviderImage
from app.models.provider_menu import ProviderMenu
from app.models.complaint import Complaint
from app.models.feedback import Feedback
from app.models.admin_setting import AdminSetting
from app.extensions import db

def approve_provider(provider_id):
    provider = Provider.query.get(provider_id)
    if provider:
        provider.is_approved = True
        db.session.commit()
        return True
    return False

def get_all_users():
    return User.query.all()

def get_all_providers():
    return Provider.query.all()

def get_all_complaints():
    return Complaint.query.all()

def get_all_feedback():
    return Feedback.query.all()

def update_setting(key, value):
    setting = AdminSetting.query.filter_by(setting_key=key).first()
    if setting:
        setting.setting_value = value
    else:
        setting = AdminSetting(setting_key=key, setting_value=value)
        db.session.add(setting)
    db.session.commit()
    return setting
