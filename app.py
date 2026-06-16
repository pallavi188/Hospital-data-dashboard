from flask import Flask, jsonify
from flask_cors import CORS
from data import (
    get_summary,
    get_age_distribution,
    get_admission_trends,
    get_disease_frequency,
    get_severity_distribution
)

app = Flask(__name__)
CORS(app)  # Allow React frontend to call this API

@app.route("/api/summary")
def summary():
    return jsonify(get_summary())

@app.route("/api/age-distribution")
def age_distribution():
    return jsonify(get_age_distribution())

@app.route("/api/admission-trends")
def admission_trends():
    return jsonify(get_admission_trends())

@app.route("/api/disease-frequency")
def disease_frequency():
    return jsonify(get_disease_frequency())

@app.route("/api/severity-distribution")
def severity_distribution():
    return jsonify(get_severity_distribution())

if __name__ == "__main__":
    app.run(debug=True, port=5000)
