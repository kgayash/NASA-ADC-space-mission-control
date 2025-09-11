from flask import Flask, render_template, jsonify
import random

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/data') # Using data route
def data():
    telemetry = { # Choosing random values for data
        "speed": round(random.uniform(7.5, 8.0), 2),  # km/s
        "altitude": round(random.uniform(400, 420), 1),  # km
        "fuel": round(random.uniform(20, 100), 1),  # %
        "temperature": round(random.uniform(-120, 30), 1)  # °C
    }
    return jsonify(telemetry) # Sending data values back to script using jsonify so that it can update html

if __name__ == '__main__':
    app.run(debug=True)