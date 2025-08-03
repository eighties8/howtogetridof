#!/bin/bash

# How to Get Rid Of - Deployment Script

echo "🚀 Starting deployment process..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run tests (if any)
echo "🧪 Running tests..."
npm run lint

# Build the project
echo "🔨 Building for production..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Check if we're deploying to Vercel
    if [ "$1" = "vercel" ]; then
        echo "🚀 Deploying to Vercel..."
        npx vercel --prod
    elif [ "$1" = "netlify" ]; then
        echo "🚀 Deploying to Netlify..."
        echo "Please run: netlify deploy --prod"
    else
        echo "✅ Build complete! Your site is ready for deployment."
        echo ""
        echo "Deployment options:"
        echo "  ./deploy.sh vercel    - Deploy to Vercel"
        echo "  ./deploy.sh netlify   - Instructions for Netlify"
        echo "  npm start             - Start production server locally"
        echo ""
        echo "Static files are in the .next directory"
    fi
else
    echo "❌ Build failed! Please check the errors above."
    exit 1
fi 