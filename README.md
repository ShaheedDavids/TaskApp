# Daily Planner Application

A simple, web-based task management and weekly planning application built with Flask.

## Features

- Add, complete, and delete tasks
- View active and completed tasks
- Weekly planner functionality
- Data stored locally

## Requirements

- Python 3.x
- Required Python packages (see requirements.txt)

## Installation

1. **Ensure Python is installed on your system**
   - Download and install from [python.org](https://www.python.org/downloads/)
   - Make sure to check "Add Python to PATH" during installation

2. **Install required packages**
   - Open a command prompt/terminal
   - Navigate to the application folder
   - Run: `pip install -r requirements.txt`

## Running the Application

Simply double-click the `start_app.bat` file. This will:
- Start the Flask server
- Open the application in your default web browser
- Store tasks in a local database

To stop the application, press Ctrl+C in the command prompt window that opens.

## Using the Application

- **Home Page**: Manage your daily tasks
- **Weekly Planner**: Plan your week

## Data Storage

All your data is stored locally in a SQLite database file in:
- `your_database.db` when running directly
- `%APPDATA%\DailyPlanner\daily_planner.db` if packaged as an executable

## Troubleshooting

If the application doesn't start:
1. Ensure Python is installed and in your PATH
2. Make sure all required packages are installed
3. Check for any error messages in the command window 