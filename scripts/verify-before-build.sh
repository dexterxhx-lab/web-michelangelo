#!/bin/bash

# Systematic Debugging - Pre-Build Verification
# Following Phase 1: Root Cause Investigation

echo "🔍 Pre-Build Verification - Systematic Debugging"
echo "=================================================="
echo ""

cd /home/octopus/projects/web-michelangelo

echo "Phase 1: Root Cause Investigation"
echo "-----------------------------------"
echo ""

# 1. Check TypeScript compilation
echo "1️⃣  Checking TypeScript compilation..."
npx tsc --noEmit 2>&1 | head -50
echo ""

# 2. Check for missing imports
echo "2️⃣  Checking for missing imports..."
grep -r "import.*from '@/components" src/app/page.tsx src/components/layout/*.tsx 2>/dev/null | head -20
echo ""

# 3. Check if all referenced files exist
echo "3️⃣  Verifying file existence..."
echo "Checking Hero.tsx: $([ -f src/components/layout/Hero.tsx ] && echo '✅ EXISTS' || echo '❌ MISSING')"
echo "Checking Navbar.tsx: $([ -f src/components/layout/Navbar.tsx ] && echo '✅ EXISTS' || echo '❌ MISSING')"
echo "Checking Footer.tsx: $([ -f src/components/layout/Footer.tsx ] && echo '✅ EXISTS' || echo '❌ MISSING')"
echo "Checking ProductCard.tsx: $([ -f src/components/products/ProductCard.tsx ] && echo '✅ EXISTS' || echo '❌ MISSING')"
echo "Checking globals.css: $([ -f src/styles/globals.css ] && echo '✅ EXISTS' || echo '❌ MISSING')"
echo ""

# 4. Check for syntax errors in key files
echo "4️⃣  Checking for obvious syntax errors..."
node -c src/components/layout/Hero.tsx 2>&1 || echo "Hero.tsx has syntax issues"
node -c src/components/layout/Navbar.tsx 2>&1 || echo "Navbar.tsx has syntax issues"
node -c src/components/layout/Footer.tsx 2>&1 || echo "Footer.tsx has syntax issues"
echo ""

# 5. Check package.json dependencies
echo "5️⃣  Verifying critical dependencies..."
grep -E "(framer-motion|next|react|lucide-react|next-themes)" package.json | head -10
echo ""

# 6. Check for CSS issues
echo "6️⃣  Checking CSS file..."
head -30 src/styles/globals.css
echo ""

echo "✅ Pre-build verification complete!"
echo ""
echo "If all checks passed, proceed with build:"
echo "  npm run build"
