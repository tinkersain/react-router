# React Router tutorial project (GreatStack) - rebuilt from the video

## Run it
1. Install packages (once):
   npm install
2. Start the fake jobs API in one terminal (needed for the Jobs pages):
   npm run server
   (same as the video: npx json-server --watch data.json --port 5000, run inside src/assets)
3. Start the React app in a second terminal:
   npm run dev
4. Open http://localhost:5173

## Pages
/            Home
/products    Products
/about       About
/contact     Contact (+ /contact/info and /contact/form)
/jobs        Job list (loaded from json-server)
/jobs/:id    Job details
anything else -> 404 page
