#!/bin/bash

echo "🏗️  Building Michelangelo's - Buddha Pizza Clone"
echo "================================================"
echo ""

cd /home/octopus/projects/web-michelangelo

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf .next

# Build
echo "🔨 Running build..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build successful!"
    echo ""
    echo "🐳 Building Docker image..."
    docker build -t michelangelo-web:buddha-v2 .
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "🛑 Stopping old container..."
        docker stop michelangelo-web 2>/dev/null || true
        docker rm michelangelo-web 2>/dev/null || true
        
        echo ""
        echo "🚀 Starting new container..."
        docker run -d -p 3000:3000 --restart always --name michelangelo-web michelangelo-web:buddha-v2
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Deployment successful!"
            echo ""
            echo "🌐 Open http://localhost:3000"
            echo ""
            echo "📝 Container logs:"
            sleep 3
            docker logs --tail 20 michelangelo-web
        fi
    fi
else
    echo ""
    echo "❌ Build failed. Check errors above."
    exit 1
fi
