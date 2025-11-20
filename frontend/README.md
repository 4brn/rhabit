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

  ```shell
  cd frontend
  ```
  
2. Install dependencies

  ```shell
  npm install
  ```

3. Start the development server

  ```shell
  npm run dev
  ```    

4. Open `http://localhost:5173/` in the browser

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

  ```shell
  npm run dev
  ```

- Install packages/dependencies	

  ```shell
  npm install <packages>
  ```

- Build for production

  ```shell
  npm run build
  ```

- Preview production build	

  ```shell
  npm run preview
  ```

## Git workflow

- DO NOT push to main
- Separate branch for every feature

### Push a new branch to gitlab

1. Create a local branch

  ```shell
  git branch <branch-name>
  ```

2. Switch to branch

  ```shell
  git switch <branch-name>
  ```

3. Make changes

4. Commit changes 

  ```shell
  git add -A
  git commit -m "commit message"
  ```

5. Push local branch to remote

  ```shell
  git push -u origin <branch-name>
  ```