@echo off
echo Starting Basketpal frontend with cloud backend...
cd basketpal-fe
set VITE_API_URL=https://basketpal-be.onrender.com
npm run dev
