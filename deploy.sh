
#!/bin/bash

# Deployment Script for Atif's Universe Portfolio

# Exit immediately if a command exits with a non-zero status.
set -e

echo "🚀 Starting deployment of Atif's Universe..."

# --- Configuration ---
# PM2 App Name
PM2_APP_NAME="atifs-universe"

echo "✅ Git operations skipped. Deploying the current state of the files."

# --- Explicitly remove .next directory for a completely clean build ---
echo "🧹 Explicitly removing existing .next directory..."
rm -rf .next

# --- Install Dependencies ---
echo "📦 Installing/updating dependencies (production)..."
# Use npm:
npm install --omit=dev # Modern equivalent of --production

# --- Build the Project ---
echo "🛠️ Building the Next.js application for production..."
# Use npm:
npm run build

# --- Restart with PM2 ---
# Ensure PM2 is installed globally: npm install pm2 -g (Run this command manually once if not already installed)

echo "🔄 Managing application with PM2..."
if pm2 list | grep -q "$PM2_APP_NAME"; then
  echo "↪️ Application '$PM2_APP_NAME' is already running. Restarting..."
  pm2 restart $PM2_APP_NAME --update-env # --update-env ensures .env changes are picked up
else
  echo "▶️ Application '$PM2_APP_NAME' not found. Starting..."
  # The `npm run start` script (usually `next start`) will be used.
  pm2 start npm --name "$PM2_APP_NAME" -- run start
fi

echo "💾 Saving PM2 process list to resurrect on reboot..."
pm2 save

echo "✅ PM2 process status:"
pm2 list

echo "✅ Deployment script finished."
echo "ℹ️ Application '$PM2_APP_NAME' should now be running via PM2."
echo "Ensure your .env file is correctly configured in the project root."
echo "You can check logs with: pm2 logs $PM2_APP_NAME"
