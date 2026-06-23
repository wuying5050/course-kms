@echo off
echo Starting HTTP server on port 9508...
echo.
echo Server will be available at: http://localhost:9508/swimlane.html
echo.
echo Press Ctrl+C to stop the server
echo.
python -m http.server 9508
