# The Glam App

This project is a MERN stack application configured for easy deployment on Render.

## Project Structure

- **Backend**: Node.js/Express server.
- **Frontend**: React application.
- **Root**: Contains scripts to manage both parts.

## Local Development

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
    This installs dependencies for the root, backend, and frontend.

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    This starts the backend server (port 5000) and the frontend development server (port 3000) concurrently.

## Production Build & Run

To test the production build locally:

1.  **Build**:
    ```bash
    npm run build
    ```
    This builds the frontend into `Frontend/build`.

2.  **Start**:
    ```bash
    npm start
    ```
    This starts the backend server, which also serves the built frontend on http://localhost:5000.

## Deployment on Render

1.  Push this code to a GitHub repository.
2.  Create a new **Web Service** on Render.
3.  Connect your GitHub repository.
4.  Use the following settings:
    - **Runtime**: Node
    - **Build Command**: `npm run build`
    - **Start Command**: `npm start`
    - **Environment Variables**:
        - `MONGO_URI`: Your MongoDB connection string.
5.  Deploy!
