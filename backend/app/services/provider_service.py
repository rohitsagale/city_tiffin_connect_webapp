from app.models.provider import Provider
from app.models.provider_menu import ProviderMenu
from app.models.subscription import Subscription
from app.models.feedback import Feedback
from app.models.complaint import Complaint
from app.models.provider_hours import ProviderHours
from app.models.provider_images import ProviderImage
from app.models.provider_menu import ProviderMenu
from app.extensions import db

def get_provider_by_user(user_id):
    return Provider.query.filter_by(user_id=user_id).first()

def update_provider_profile(provider, data):
    for key, value in data.items():
        if hasattr(provider, key):
            setattr(provider, key, value)
    db.session.commit()
    return provider

def get_provider_menus(provider_id):
    return ProviderMenu.query.filter_by(provider_id=provider_id).all()

def add_provider_menu(provider_id, data):
    menu = ProviderMenu(
        provider_id=provider_id,
        day_of_week=data["day_of_week"],
        meal_type=data["meal_type"],
        items=data["items"],
        price=data["price"]
    )
    db.session.add(menu)
    db.session.commit()
    return menu

def get_provider_subscriptions(provider_id):
    return Subscription.query.filter_by(provider_id=provider_id).all()

def get_provider_feedback(provider_id):
    return Feedback.query.filter_by(provider_id=provider_id).all()

def get_provider_complaints(provider_id):
    return Complaint.query.filter_by(provider_id=provider_id).all()

def get_provider_dashboard(provider_id):
    total_subs = Subscription.query.filter_by(provider_id=provider_id).count()
    total_feedback = Feedback.query.filter_by(provider_id=provider_id).count()
    avg_rating = db.session.query(db.func.avg(Feedback.rating)).filter_by(provider_id=provider_id).scalar()
    return {
        "total_subscribers": total_subs,
        "feedback_count": total_feedback,
        "average_rating": round(avg_rating or 0, 2)
    }




# -------- Provider Hours --------
def get_provider_hours(provider_id):
    return ProviderHours.query.filter_by(provider_id=provider_id).all()


def set_provider_hours(provider_id, data):
    day = data["day_of_week"]
    existing = ProviderHours.query.filter_by(provider_id=provider_id, day_of_week=day).first()

    if existing:
        for key, value in data.items():
            if hasattr(existing, key):
                setattr(existing, key, value)
    else:
        new_hour = ProviderHours(provider_id=provider_id, **data)
        db.session.add(new_hour)

    db.session.commit()   




# -------- Provider Images --------
def get_provider_images(provider_id):
    return ProviderImage.query.filter_by(provider_id=provider_id).all()

def add_provider_image(provider_id, data):
    image = ProviderImage(provider_id=provider_id, **data)
    db.session.add(image)
    db.session.commit()
    return image

# -------- Provider Menus --------
def get_provider_menus(provider_id):
    return ProviderMenu.query.filter_by(provider_id=provider_id).all()

def add_provider_menu(provider_id, data):
    menu = ProviderMenu(provider_id=provider_id, **data)
    db.session.add(menu)
    db.session.commit()
    return menu
