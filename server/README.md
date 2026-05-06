# Server (Backend) 

## What is this?

This is the backend of the TODO app. It's a Node.js server that handles saving, loading, editing, and deleting todos. The frontend talks to this server, and this server talks to MongoDB (the database).

---

## How to run it

### Step 1 — Make sure you have Node.js installed

```
check the node version = node -v
```

You need version 14 or higher. Download from [nodejs.org](https://nodejs.org) if you don't have it.

---

### Step 2 — Install the dependencies

Open a terminal, go into the `server` folder, and run:

```
cd server
npm install
```

---

### Step 3 — Set up your MongoDB connection

You need a MongoDB database. There are two ways to do this:

#### Option A — MongoDB Atlas (cloud, recommended for sharing/demos)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string — it looks something like this:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.abcde.mongodb.net/?appName=todo
   ```
5. Open `server.js` and paste your connection string in this line:
   ```js
   mongoose.connect("YOUR_CONNECTION_STRING_HERE")
   ```
---

### Step 4 — Start the server

```
node server.js
```

The server will run on **http://localhost:3001**

You should see:
```
Server running on port 3001
MongoDB connected
```

---

## API endpoints

These are the routes the frontend uses:

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo's title/description |
| PATCH | `/api/todos/:id/done` | Toggle done/not done |
| DELETE | `/api/todos/:id` | Delete a todo |

---

## MongoDB connection notes

- The connection string in the code contains a username and password — **do not commit real credentials to a public GitHub repo**. Use a `.env` file for production.
- If you're using Atlas, make sure you've added your IP address to the "Network Access" whitelist (or allow access from anywhere: `0.0.0.0/0` for development).
- If MongoDB can't connect, the server will still start but all API calls will fail. Check the terminal for error messages.

---

## Assumptions & limitations

- This server does not have authentication — anyone who can reach port 3001 can read and modify todos.
- There is no pagination. If you store thousands of todos, the GET all endpoint will return all of them at once.
- Error messages returned by the API are basic and intended for development, not production use.
- The `tag` field on a todo is a free string — validation of allowed tag values happens on the frontend only.
- Tested with Node.js v18+ and MongoDB Atlas free tier.