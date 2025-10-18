from flask import Blueprint
from controllers.payments_controller import done_pay


payment_bp = Blueprint('payment_bp',__name__)


@payment_bp.route('/payment')
def add_pay():
 return done_pay()