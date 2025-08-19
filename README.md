Weather App (React + Vite) - README

A simple weather search app built with React and Vite that fetches current conditions from OpenWeatherMap.

✨ Features
- Search weather by city name
- Shows temperature (°C), conditions, feels like, humidity, wind
- Weather icon from OpenWeather
- Error + loading states
- Clean, minimal UI

🧰 Tech Stack
- React (Hooks)
- Vite
- Fetch API
- OpenWeatherMap Current Weather API

🚀 Getting Started

1) Prerequisites
- Node.js LTS (18+ recommended)
- npm (comes with Node)
- An OpenWeather account + API key

2) Clone & Install
git clone https://github.com/<your-username>/weather-app.git
cd weather-app
npm install

3) Environment Variables
Create a file named .env in the project root:
VITE_WEATHER_API_KEY=YOUR_OPENWEATHER_KEY

Important: .env is ignored by Git (ensure .gitignore contains .env).

4) Run Dev Server
npm run dev

5) Build for Production
npm run build
npm run preview   # optional: preview the production build locally

📁 Project Structure
weather-app/
├─ public/
├─ src/
│  ├─ App.jsx
│  └─ main.jsx
├─ .env                # not committed
├─ .gitignore
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md

🔑 API Notes
- Current weather endpoint used:
  https://api.openweathermap.org/data/2.5/weather?q=<CITY>&appid=<KEY>&units=metric
- You can localize descriptions by adding &lang=en (or de, etc.).

🛫 Deploy

Vercel (recommended)
1. Push this repo to GitHub.
2. On vercel.com → New Project → import repo.
3. Add Environment Variable:  
   Key: VITE_WEATHER_API_KEY  
   Value: your key  
4. Build command: npm run build  
   Output directory: dist  
5. Deploy.

Netlify
1. New site from Git → choose repo.
2. Build command: npm run build  
   Publish directory: dist
3. Add env var VITE_WEATHER_API_KEY in Site settings → Build & deploy → Environment.

🧪 Troubleshooting
- 401 Unauthorized → wrong/missing API key or not yet activated (new keys may take a few minutes).
- City not found → check spelling or try a different city.
- Env not read → restart dev server after creating .env.

📜 License
MIT (feel free to use and modify).

