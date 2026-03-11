// Simple live reload script for development
(function() {
    // Only run in development mode
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        return;
    }

    console.log('Live reload initialized for development');
    
    // List of file paths to check
    const filesToCheck = [
        '/static/css/styles.css',
        '/static/js/home.js',
        '/static/js/weekly_planner.js'
    ];
    
    // Store the last modified timestamps
    const lastModified = {};
    
    // Initialize timestamps
    filesToCheck.forEach(file => {
        lastModified[file] = 0;
    });
    
    // Check for changes every 2 seconds
    setInterval(() => {
        filesToCheck.forEach(file => {
            // Append a timestamp to avoid caching
            const url = `${file}?check=${new Date().getTime()}`;
            
            fetch(url, { method: 'HEAD' })
                .then(response => {
                    const lastMod = response.headers.get('Last-Modified');
                    const timestamp = new Date(lastMod).getTime();
                    
                    // If we have a previous timestamp and it's different
                    if (lastModified[file] !== 0 && lastModified[file] !== timestamp) {
                        console.log(`File ${file} changed, reloading page...`);
                        window.location.reload();
                    }
                    
                    // Update the timestamp
                    lastModified[file] = timestamp;
                })
                .catch(error => {
                    console.error(`Error checking file ${file}:`, error);
                });
        });
    }, 2000);
})(); 