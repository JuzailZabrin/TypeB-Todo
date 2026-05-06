# Client (Frontend)

## What is this?

This is the frontend of the TODO app. It's a React app that runs in your browser and lets you manage your tasks. It talks to the backend server to save and load your todos.

---

## How to run it

### Step 1 — Make sure you have Node.js installed

You need Node.js on your computer. Check by running:

```
node -v
```

If you see a version number (like `v18.0.0`), you're good. If not, download it from [nodejs.org](https://nodejs.org).

---

### Step 2 — Install the dependencies

Open a terminal, go into the `client` folder, and run:

```
cd client
npm install
```

This downloads all the packages the app needs. It only takes a minute.

---

### Step 3 — Make sure the backend is running first

The frontend needs the backend server running on **port 3001** to work. See the backend README for how to start it.

---

### Step 4 — Start the app

```
npm start
```

This opens the app in your browser at **http://localhost:3000**

That's it! You should see the todo app.

---

## What you can do in the app

- **Add a task** — In the main page there will be a form,type a title (and optional description) & click "Add task"
- **Mark as done** — Click the checkbox on the left of any task
- **Edit a task** — Hover over a task and click the pencil (✎) button
- **Delete a task** — Hover over a task and click the X button
- **Filter tasks** — Use the sidebar to switch between All, Active, and Completed views

---

## Assumptions & limitations

- The app expects the backend to be running on `http://localhost:3001`. If your backend runs on a different port, update the `API` constant at the top of `src/App.js`.
- There is no login or authentication — all tasks are shared (this is a simple demo app).
- Tested on modern browsers (Chrome, Firefox, Edge). 