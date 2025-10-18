from flask import json,jsonify,request

# data base instance
from extensions import get_connection

def done_pay():
 return "Okay Done Payment"