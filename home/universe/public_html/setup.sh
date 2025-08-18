
#!/bin/bash

# ####################################################################
# Atif's Universe - Initial Server Setup Script
# ####################################################################
# This script is designed to be run ONCE on a fresh Ubuntu 22.04 server.
# It prepares the server environment for deploying the Next.js application.
#
# IMPORTANT: Run this script with a user that has sudo privileges.
# DO NOT run directly as root for security best practices.
#
# To run:
# 1. Upload your entire project folder to the server (e.g., using scp or FileZilla).
# 2. Connect to your server via SSH.
#    ssh your-user@your-server-ip
# 3. Navigate into the project folder.
#    cd /path/to/your-project
# 4. Make the script executable.
#    chmod +x setup.sh
# 5. Run the script.
#    ./setup.sh
# ####################################################################

# Exit immediately if a command exits with a non-zero status.
set -e

echo "🚀 Starting Server Setup for Atif's Universe..."
echo "This script will install Node.js, PM2, and Nginx."

# --- 1. System Updates ---
echo "🔄 Updating package lists..."
sudo apt-get update
sudo apt-get upgrade -y

# --- 2. Install Node.js (using NodeSource for a specific version) ---
echo "📦 Installing Node.js v18..."
# The official Ubuntu repo might have an old version. NodeSource is a reliable way to get specific versions.
sudo apt-get install -y ca-certificates curl gnupg
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | sudo gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg
NODE_MAJOR=18
echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_$NODE_MAJOR.x nodistro main" | sudo tee /etc/apt/sources.list.d/nodesource.list
sudo apt-get update
sudo apt-get install nodejs -y
echo "✅ Node.js and npm installed successfully."
node -v
npm -v

# --- 3. Install PM2 Process Manager ---
echo "📦 Installing PM2 globally..."
sudo npm install pm2 -g
echo "✅ PM2 installed successfully."

# --- 4. Install Nginx Web Server ---
echo "📦 Installing Nginx..."
sudo apt-get install nginx -y
echo "✅ Nginx installed successfully."

# --- 5. Configure Firewall (UFW) ---
echo "🔥 Configuring firewall..."
sudo ufw allow 'OpenSSH'
sudo ufw allow 'Nginx Full'
# The following command will enable the firewall. Make sure you have allowed SSH access.
# It may ask for confirmation.
sudo ufw enable
echo "✅ Firewall configured to allow SSH and Web traffic."
sudo ufw status

# --- Final Instructions ---
echo ""
echo "✅ Server setup is complete!"
echo "--------------------------------------------------"
echo "NEXT STEPS:"
echo ""
echo "1. Your project files should already be on the server. You are currently inside the project directory."
echo ""
echo "2. Configure Environment Variables:"
echo "   - On your local machine, run the app (npm run dev) and go to http://localhost:9002/app-config-and-deployment-interface."
echo "   - Generate the .env content with your production values."
echo "   - On the server, create the .env file in the current directory: nano .env"
echo "   - Paste the content into the file and save it."
echo ""
echo "3. Run the Deployment Script:"
echo "   - Make the deployment script executable: chmod +x deploy.sh"
echo "   - Run the script: ./deploy.sh"
echo "   - This will install dependencies, build the app, and start it with PM2."
echo ""
echo "4. Configure Nginx:"
echo "   - Follow the Nginx reverse proxy setup in DEPLOYMENT_GUIDE.md to make your site live on your domain."
echo ""
echo "For detailed instructions, refer to the DEPLOYMENT_GUIDE.md file."
echo "--------------------------------------------------"
