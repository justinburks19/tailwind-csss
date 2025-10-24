Step 1: 
npm create vite@latest my-react-app -- --template react

step 2: Install Tailwind css via terminal
npm install tailwindcss @tailwindcss/vite

step 3: Add the 
@tailwindcss/vite to vite.config.js 
import tailwindcss from '@tailwindcss/vite'

vite.config.js
-------------------------------
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
-------------------------------


step 4: Add @import "tailwindcss";
to index.css. and also import tailwindcss within it! 
The very root folder to run it all


step 5: Run the build via packages, "scripts"-"dev". 
Right click dev and run build or
npm run dev. 

step 6: Note: 
Use cd "your-main-file"! and then npm run dev