
# Deployment & Workflow Guide

This guide provides step-by-step instructions for local development, version control with Git/GitHub, initial server setup, and deploying to a production server.

---

## Part 1: Initial Server Setup (One-Time Task)

This section is for setting up a fresh Ubuntu 22.04 server for the first time.

### Using the Automated Setup Script (Recommended)

The project includes a `setup.sh` script to automate the installation of all required server software.

1.  **Upload the Script to Your Server:**
    From your local machine, use `scp` to copy the script to your server.
    ```bash
    scp setup.sh your-user@your-server-ip:~/
    ```

2.  **Connect to Your Server:**
    ```bash
    ssh your-user@your-server-ip
    ```

3.  **Make the Script Executable:**
    ```bash
    chmod +x setup.sh
    ```

4.  **Run the Script:**
    ```bash
    ./setup.sh
    ```
    The script will update your server and install Node.js, PM2, Git, and Nginx. It will also configure the firewall. Follow the "NEXT STEPS" printed at the end of the script to proceed with deployment.

### Manual Server Setup

If you prefer to install software manually, here are the required components:
*   **Node.js (v18+) & npm:** Required to run the application.
*   **Git:** Required to clone the repository.
*   **PM2:** A process manager to keep the application running. (`sudo npm install pm2 -g`)
*   **Nginx (or other web server):** Recommended as a reverse proxy to handle public traffic.

---

## Part 2: Local Development

### Prerequisites

*   **Node.js:** Version 18.x or later.
*   **npm:** Package manager.
*   **Git:** For version control.
*   **(Optional) Laragon:** For a managed local environment on Windows.

### Option A: Standard Local Setup

1.  **Clone the Repository:**
    ```bash
    git clone <your-repository-url>
    cd atifs-universe # Or your project directory name
    ```

2.  **Install Dependencies:**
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

1.  **Clone into Laragon's `www` Directory:**
    ```bash
    # Navigate to C:\laragon\www
    git clone <your-repository-url> atifs-universe
    ```

2.  **Start Laragon & Run the App:**
    *   Click "Start All" in Laragon.
    *   Use Laragon's `Terminal` to navigate to your project (`cd atifs-universe`).
    *   Install dependencies (`npm install`) and run the dev server (`npm run dev`).
    *   Access your application at `http://atifs-universe.test`.

---

## Part 3: Version Control with Git & GitHub

Push your project to a GitHub repository to track changes.

1.  **Create a Repository on GitHub:**
    *   Go to GitHub and create a new, empty repository.
    *   Copy the repository URL.

2.  **Initialize Git and Push:**
    ```bash
    # In your local project directory
    git init -b main
    git add .
    git commit -m "Initial commit"
    git remote add origin <your-repository-url>
    git push -u origin main
    ```
**Note:** Your `.env` file should **never** be committed to GitHub.

---

## Part 4: Deploying to the Production Server

After the initial server setup (Part 1), follow these steps to deploy your application.

1.  **Connect to Your Server:**
    ```bash
    ssh your-user@your-server-ip
    ```

2.  **Clone Your Repository:**
    *   Navigate to your deployment directory (e.g., `~/public_html`).
    ```bash
    # Clone the project into the current directory
    git clone <your-repository-url> .
    ```

3.  **Create Production `.env` File:**
    *   Use the form at `http://your-local-dev-url:9002/app-config-and-deployment-interface` to generate the `.env` content with your production credentials.
    *   On the server, create the `.env` file: `nano .env`
    *   Paste the content, save, and exit.

4.  **Use the Deployment Script (Recommended):**
    *   The project includes a `deploy.sh` script to automate deployments.
    *   Make the script executable: `chmod +x deploy.sh`
    *   Run the script: `./deploy.sh`
    *   This script will pull the latest code from Git, install dependencies, build the project, and restart the application using PM2.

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
```