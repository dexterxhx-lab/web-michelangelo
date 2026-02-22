#!/bin/bash

# Fase 2: Análisis con Skills UI/UX Pro Max
# Este script ejecuta todas las búsquedas necesarias

SKILL_PATH="/home/octopus/Dev_Global/Skill_Library/collection_guanyang/skills/ui-ux-pro-max/scripts/search.py"

echo "🔍 Fase 2: Análisis con UI/UX Pro Max Skill"
echo "=========================================="
echo ""

# 1. Producto: Restaurant
echo "1️⃣  Buscando recomendaciones para RESTAURANT..."
python3 "$SKILL_PATH" "pizza restaurant casual dining" --domain product
echo ""
echo "---"
echo ""

# 2. Estilo: Dark Mode + Minimalism
echo "2️⃣  Buscando estilo DARK MODE + MINIMALISM..."
python3 "$SKILL_PATH" "dark minimalism" --domain style
echo ""
echo "---"
echo ""

# 3. Tipografía: Condensed + Modern
echo "3️⃣  Buscando tipografía CONDENSED + MODERN..."
python3 "$SKILL_PATH" "condensed modern" --domain typography
echo ""
echo "---"
echo ""

# 4. Paleta de colores: Restaurant
echo "4️⃣  Buscando paleta de colores para RESTAURANT..."
python3 "$SKILL_PATH" "restaurant food" --domain color
echo ""
echo "---"
echo ""

# 5. UX: Animation
echo "5️⃣  Buscando mejores prácticas UX: ANIMATION..."
python3 "$SKILL_PATH" "animation" --domain ux
echo ""
echo "---"
echo ""

# 6. UX: Accessibility
echo "6️⃣  Buscando mejores prácticas UX: ACCESSIBILITY..."
python3 "$SKILL_PATH" "accessibility" --domain ux
echo ""
echo "---"
echo ""

# 7. Stack: Next.js
echo "7️⃣  Buscando mejores prácticas para NEXT.JS..."
python3 "$SKILL_PATH" "layout responsive" --stack nextjs
echo ""
echo "---"
echo ""

echo "✅ Análisis completo!"
echo ""
echo "📋 Revisa los resultados arriba para implementar las recomendaciones."
