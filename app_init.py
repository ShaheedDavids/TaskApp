import os
import sys
import logging
from flask import Flask, render_template
from sqlalchemy.engine import Engine
from sqlalchemy import event
from abilities import apply_sqlite_migrations
from models import db

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Determine if application is running in bundled mode or not
if getattr(sys, 'frozen', False):
    # If running as executable, use the executable directory
    base_dir = sys._MEIPASS
    # For Windows, use AppData folder for database
    user_data_dir = os.path.join(os.environ['APPDATA'], 'DailyPlanner')
    # Create directory if it doesn't exist
    if not os.path.exists(user_data_dir):
        os.makedirs(user_data_dir)
    db_path = os.path.join(user_data_dir, 'daily_planner.db')
    migrations_dir = os.path.join(base_dir, 'migrations')
else:
    # If running as script, use current directory
    base_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(base_dir, 'your_database.db')
    migrations_dir = os.path.join(base_dir, 'migrations')

@event.listens_for(Engine, "connect")
def set_sqlite_pragma(dbapi_connection, connection_record):
    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA foreign_keys=ON")
    cursor.close()

app = Flask(__name__, static_folder=os.path.join(base_dir, 'static'))

# Set Flask secret key
app.config['SECRET_KEY'] = 'supersecretflaskskey'

# Initialize database with the correct path
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
db.init_app(app)

# Set error handlers close to initialisation
@app.errorhandler(404)
def page_not_found(e):
    logger.error(f"404 error: {e}")
    return render_template('errors/404.html'), 404

@app.errorhandler(500)
def internal_server_error(e):
    logger.error(f"500 error: {e}")
    return render_template('errors/500.html'), 500

# Apply database migrations
with app.app_context():
    apply_sqlite_migrations(db.engine, db.Model, migrations_dir)