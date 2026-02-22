#!/bin/bash

echo "🔍 Verificando estado actual..."
echo ""

# Check if container is running
echo "📦 Containers de Michelangelo:"
docker ps -a | grep michelangelo || echo "No hay containers de michelangelo"
echo ""

# Check if image exists
echo "🖼️  Imágenes de Michelangelo:"
docker images | grep michelangelo || echo "No hay imágenes de michelangelo"
echo ""

# Check if port 3000 is in use
echo "🔌 Puerto 3000:"
lsof -i :3000 || echo "Puerto 3000 está libre"
echo ""

echo "🏗️  Iniciando build..."
echo "================================"

cd /home/octopus/projects/web-michelangelo

# Build
docker build -t michelangelo-web:v3 .

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build exitoso!"
    echo ""
    echo "🛑 Deteniendo containers anteriores..."
    docker stop michelangelo-web 2>/dev/null || true
    docker rm michelangelo-web 2>/dev/null || true
    
    echo ""
    echo "🚀 Iniciando nuevo container..."
    docker run -d -p 3000:3000 --restart always --name michelangelo-web michelangelo-web:v3
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Container iniciado exitosamente!"
        echo ""
        echo "📊 Estado del container:"
        docker ps | grep michelangelo
        echo ""
        echo "📝 Últimas líneas del log:"
        sleep 3
        docker logs --tail 20 michelangelo-web
        echo ""
        echo "🌐 Abre http://localhost:3000 en tu navegador"
    else
        echo ""
        echo "❌ Error al iniciar el container"
    fi
else
    echo ""
    echo "❌ Build falló. Revisa los errores arriba."
    exit 1
fi
