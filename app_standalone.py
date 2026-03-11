import os
import sys
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Determine if application is running in bundled mode or not
if getattr(sys, 'frozen', False):
    # If the application is run as a bundle, the PyInstaller bootloader
    # extends the sys module by a flag frozen=True and sets the app 
    # path into variable _MEIPASS.
    application_path = sys._MEIPASS
    # Running as executable
    logger.info(f"Running as executable from {application_path}")
else:
    # Running as script
    application_path = os.path.dirname(os.path.abspath(__file__))
    logger.info(f"Running as script from {application_path}")

# Change current directory to app location
os.chdir(application_path)

# Import after path is set
from app_init import app
from routes import *

def run_app():
    app.run(host="0.0.0.0", port=8080, debug=False)

if __name__ == "__main__":
    run_app() 