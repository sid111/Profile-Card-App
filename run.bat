@echo off
REM === Run React App with Auto-Install ===
cd /d %~dp0

echo Checking for node_modules folder...
IF NOT EXIST node_modules (
    echo node_modules not found. Installing dependencies...
    npm install
)

echo Starting React App...
npm start

pause
