# Frontend

## Tech stack

- Vite
- React
- JavaScript
- TailwindCSS
- DaisyUI
- Dexie

## Development environment setup

1. Go to the frontend folder

  `cd frontend`
  
1. Install dependencies

  `npm install`

1. Start the development server

  `npm run dev`

1. Open http://localhost:5173/ in the browser

## Project structure 

```txt
frontend/
 ├─ public/          # Static files/images/logos
 ├─ src/
 │  ├─ lib/          # Helper functions (database comunitaion, calculations, ...)
 │  ├─ pages/        # Pages 
 │  ├─ components/   # Reusable UI components 
 │  ├─ App.jsx       # Root component
 │  ├─ main.jsx      # React entry point
 │  └─ index.css     # Global styles
 ├─ package.json     # Dependencies + Scripts
 └─ vite.config.js   # Vite configuration
 ```

## Commands

- Run devevelopment server
  `npm run dev`
- Install packages/dependencies	
  `npm install something`
- Build for production
  `npm run build`
- Preview production build	
  `npm run preview`

## Git workflow

- DO NOT push to main
- Separate branch for every feature

### Push a new branch to gitlab
1. Create a local branch
  `git branch <branch-name>`
1. Switch to branch
  `git switch <branch-name>`
1. Make changes
1. Commit changes 
  ```shell
  git add -A
  git commit -m "commit message"
  ```
1. Push local branch to remote
  `git push -u origin <branch-name>`
