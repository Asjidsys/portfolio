
# Deployment & Workflow Guide

This guide provides step-by-step instructions for local development (including with Laragon) and deploying to a production server. This setup is designed to work offline and does not require Git or a GitHub repository.

---

## Part 1: Initial Server Setup (One-Time Task)

This section is for setting up a fresh Ubuntu 22.04 server for the first time.

### Using the Automated Setup Script (Recommended)

The project includes a `setup.sh` script to automate the installation of all required server software.

1.  **Upload the Project to Your Server:**
    From your local machine, use a tool like `scp` (or an FTP client like FileZilla) to copy the entire project folder to your server.
    ```bash
    # Example using scp to copy a local folder 'my-project' to the user's home directory on the server
    scp -r /path/to/my-project your-user@your-server-ip:~/
    ```

2.  **Connect to Your Server:**
    ```bash
    ssh your-user@your-server-ip
    ```

3.  **Navigate to Project and Run Setup:**
    ```bash
    # Go into the project directory you just uploaded
    cd my-project

    # Make the script executable
    chmod +x setup.sh

    # Run the script
    ./setup.sh
    ```
    The script will update your server and install Node.js, PM2, and Nginx. It will also configure the firewall. Follow the "NEXT STEPS" printed at the end of the script to proceed with deployment.

### Manual Server Setup

If you prefer to install software manually, here are the required components:
*   **Node.js (v18+) & npm:** Required to run the application.
*   **PM2:** A process manager to keep the application running. (`sudo npm install pm2 -g`)
*   **Nginx (or other web server):** Recommended as a reverse proxy to handle public traffic.

---

## Part 2: Local Development

### Prerequisites

*   **Node.js:** Version 18.x or later.
*   **npm:** Package manager.
*   **(Optional) Laragon:** For a managed local environment on Windows.

### Option A: Standard Local Setup

1.  **Get the Project Files:**
    *   Unzip or place the project folder in your desired location (e.g., `C:\Users\YourUser\Projects\atifs-universe`).

2.  **Install Dependencies:**
    *   Open a terminal, navigate to the project directory, and run:
        ```bash
        npm install
        ```

3.  **Configure Environment (`.env` file):**
    *   Run the development server once: `npm run dev`.
    *   Open your browser to `http://localhost:9002/app-config-and-deployment-interface`.
    *   Use the form to generate the content for your `.env` file.
    *   Create a `.env` file in your project's root and paste the content into it.

4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

### Option B: Local Development with Laragon

1.  **Place Project in Laragon's `www` Directory:**
    *   Copy your project folder into Laragon's `www` directory (usually `C:\laragon\www`).

2.  **Start Laragon & Run the App:**
    *   Click "Start All" in Laragon.
    *   Use Laragon's `Terminal` to navigate to your project (`cd atifs-universe`).
    *   Install dependencies (`npm install`) and run the dev server (`npm run dev`).
    *   Access your application at `http://atifs-universe.test` (or whatever you named the folder).

---

## Part 3: Deploying to the Production Server

After the initial server setup (Part 1), follow these steps to deploy your application.

1.  **Connect to Your Server:**
    ```bash
    ssh your-user@your-server-ip
    ```

2.  **Upload or Update Project Files:**
    *   If this is the first deployment, ensure the project files are on the server (see Part 1, Step 1).
    *   For updates, upload the changed files, overwriting the old ones. Using `scp` or an FTP client is a common way to do this.

3.  **Create Production `.env` File:**
    *   Use the form at your local development URL (`http://localhost:9002/app-config-and-deployment-interface`) to generate the `.env` content with your production credentials.
    *   On the server, inside your project directory, create the `.env` file: `nano .env`
    *   Paste the content, save, and exit.

4.  **Use the Deployment Script (Recommended):**
    *   The project includes a `deploy.sh` script to automate deployments.
    *   Make the script executable: `chmod +x deploy.sh`
    *   Run the script: `./deploy.sh`
    *   This script will install dependencies, build the project, and start/restart the application using PM2.

5.  **Configure a Reverse Proxy (Nginx Example):**
    *   To make your site accessible via a domain name (e.g., `yourdomain.com`).
    *   Create a new Nginx configuration file:
        ```bash
        sudo nano /etc/nginx/sites-available/yourdomain.com
        ```
    *   Paste a configuration like this (the application runs on port 3000 by default via `npm start`):
        ```nginx
        server {
            listen 80;
            server_name yourdomain.com www.yourdomain.com;

            location / {
                proxy_pass http://localhost:3000; # The port your Next.js app is running on
                proxy_http_version 1.1;
                proxy_set_header Upgrade $http_upgrade;
                proxy_set_header Connection 'upgrade';
                proxy_set_header Host $host;
                proxy_cache_bypass $http_upgrade;
            }
        }
        ```
    *   Enable the site and restart Nginx:
        ```bash
        sudo ln -s /etc/nginx/sites-available/yourdomain.com /etc/nginx/sites-enabled/
        sudo nginx -t
        sudo systemctl restart nginx
        ```
    *   You should now be able to access your site at `http://yourdomain.com`. Consider adding an SSL certificate with Certbot for HTTPS.
