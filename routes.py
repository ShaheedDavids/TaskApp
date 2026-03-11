import logging
from flask import render_template
from app_init import app 
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create page routes here
@app.route("/")
def home_route():
    return render_template("home.html")

@app.route("/weekly-planner")
def weekly_planner_route():
    return render_template("weekly_planner.html")