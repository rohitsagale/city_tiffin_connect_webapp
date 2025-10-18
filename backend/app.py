from flask import Flask
from flask_cors import CORS
from routes.payments_route import payment_bp


app = Flask(__name__)
CORS(app)

app.register_blueprint(payment_bp)



@app.route('/')
def Hello():
 return "Hello Guys  I am Sir"


if __name__ == '__main__':
 app.run(debug=True)