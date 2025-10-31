@echo off
echo Starting SkillSync Development Environment...

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d c:\Users\vivek\Desktop\top3\skillsync && mvn spring-boot:run"

timeout /t 10 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d c:\Users\vivek\Desktop\top3\skillsync\frontend && npm run dev"

echo.
echo SkillSync Development Environment Started!
echo Frontend: http://localhost:5173
echo Backend: http://localhost:8080
echo.