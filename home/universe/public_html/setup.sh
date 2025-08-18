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
# 1. Upload this script to your server (e.g., using scp).
#    scp setup.sh your-user@your-server-ip:~/
# 2. Connect to your server via SSH.
#    ssh your-user@your-server-ip
# 3. Make the script executable.
#    chmod +x setup.sh
# 4. Run the script.
#    ./setup.sh
# ####################################################################

# Exit immediately if a command exits with a non-zero status.
set -e

echo "🚀 Starting Server Setup for Atif's Universe..."
echo "This script will install Node.js, PM2, Git, and Nginx."

# --- 1. System Updates ---
echo "🔄 Updating package lists..."
sudo apt-get update
sudo apt-get upgrade -y

# --- 2. Install Git ---
echo "📦 Installing Git..."
sudo apt-get install git -y

# --- 3. Install Node.js (using NodeSource for a specific version) ---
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

# --- 4. Install PM2 Process Manager ---
echo "📦 Installing PM2 globally..."
sudo npm install pm2 -g
echo "✅ PM2 installed successfully."

# --- 5. Install Nginx Web Server ---
echo "📦 Installing Nginx..."
sudo apt-get install nginx -y
echo "✅ Nginx installed successfully."

# --- 6. Configure Firewall (UFW) ---
echo "🔥 Configuring firewall..."
sudo ufw allow 'OpenSSH'
sudo ufw allow 'Nginx Full'
# The following command will enable the firewall. Make sure you have allowed SSH access.
# It will ask for confirmation.
sudo ufw enable
echo "✅ Firewall configured to allow SSH and Web traffic."
sudo ufw status

# --- 7. Create Deployment Directory (Optional but good practice) ---
# We will assume the code will be in /home/your-user/public_html
# Replace 'your-user' with the actual username you will use for deployment.
# This script doesn't know the username, so this is a manual step for the user.
DEPLOY_DIR="/home/$(whoami)/public_html"
echo "ℹ️  Creating deployment directory at $DEPLOY_DIR if it doesn't exist..."
mkdir -p $DEPLOY_DIR


# --- Final Instructions ---
echo ""
echo "✅ Server setup is complete!"
echo "--------------------------------------------------"
echo "NEXT STEPS:"
echo ""
echo "1. Clone Your Repository:"
echo "   cd $DEPLOY_DIR"
echo "   git clone <your-repository-url> ."
echo ""
echo "2. Configure Environment Variables:"
echo "   - Go to http://your-domain-or-ip:9002/app-config-and-deployment-interface on your local machine."
echo "   - Generate the .env content."
echo "   - On the server, create the .env file: nano $DEPLOY_DIR/.env"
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
echo "For detailed instructions, refer to the DEPLOYMENT_GUIDE.md file in your repository."
echo "--------------------------------------------------"

```