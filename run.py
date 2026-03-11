from app_init import app
from routes import *

if __name__ == "__main__":
    # Enhanced debug configuration:
    # - debug=True enables automatic reloading
    # - use_reloader=True ensures code changes are detected 
    # - use_debugger=True provides better error messages
    # - threaded=True allows multiple requests
    app.run(
        host="0.0.0.0", 
        port=8080, 
        debug=True,
        use_reloader=True,
        use_debugger=True,
        threaded=True
    ) 