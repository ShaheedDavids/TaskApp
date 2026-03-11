import os
import sys
import time
import threading
import webbrowser
import logging
from app_standalone import run_app

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def open_browser():
    """
    Open the web browser after waiting for the server to start.
    """
    # Wait for the server to start
    time.sleep(1.5)
    # Open browser to the application URL
    url = "http://localhost:8080"
    webbrowser.open(url)
    logger.info(f"Opened browser at {url}")

if __name__ == "__main__":
    # Start browser in a separate thread
    browser_thread = threading.Thread(target=open_browser)
    browser_thread.daemon = True
    browser_thread.start()
    
    # Run the Flask application
    logger.info("Starting Daily Planner application...")
    run_app() 