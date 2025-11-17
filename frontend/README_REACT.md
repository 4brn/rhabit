<!-- 🚀 How to run the project
1. Go to the frontend folder
cd frontend

2. Install dependencies

(only required once)

npm install

3. Start the development server
npm run dev

4. Open in browser

Vite will show a link like:

http://localhost:5173/


Open that in your browser to see the app.

🧠 Tech Stack

React (UI)

Vite (build + dev server)

JavaScript

JSX

CSS 

📂 Project Structure 
frontend/
 ├─ public/          # static files
 ├─ src/
 │  ├─ pages/        # full screens (Dashboard, Habits, Stats...)
 │  ├─ components/   # reusable UI pieces (Navbar, HabitItem...)
 │  ├─ App.jsx       # root component
 │  ├─ main.jsx      # React entry point
 │  └─ index.css     # global styles
 ├─ package.json     # dependencies + scripts
 └─ vite.config.js   # Vite settings

🔧 Commands you should know
Action	Command
Run dev server	npm run dev
Install libs	npm install something
Build for production	npm run build
Preview production build	npm run preview

👨‍💻 Contributing workflow

We do NOT push to main directly.

Each change must:

Be done in a separate branch

Pushed to GitLab

Go through a Merge Request

Example:

git checkout -b feature-dashboard
git add .
git commit -m "Add basic dashboard layout"
git push -u origin feature-dashboard


Then create a Merge Request. -->