@echo off
title Simple Working Version
color 0A
cls

echo ████████████████████████████████
echo █   SIMPLE WORKING VERSION    █
echo ████████████████████████████████
echo.

echo Creating minimal working files...

REM Create minimal working contexts
mkdir frontend\contexts >nul 2>&1

echo 'use client'; > frontend\contexts\CartContext.js
echo import { createContext, useContext, useState } from 'react'; >> frontend\contexts\CartContext.js
echo const CartContext = createContext(); >> frontend\contexts\CartContext.js
echo export const CartProvider = ({children}) =^> { >> frontend\contexts\CartContext.js
echo   const [items, setItems] = useState([]); >> frontend\contexts\CartContext.js
echo   return React.createElement(CartContext.Provider, {value: {items}}, children); >> frontend\contexts\CartContext.js
echo }; >> frontend\contexts\CartContext.js
echo export const useCart = () =^> useContext(CartContext) ^|\| {}; >> frontend\contexts\CartContext.js

echo 'use client'; > frontend\contexts\AuthContext.js
echo import { createContext, useContext } from 'react'; >> frontend\contexts\AuthContext.js  
echo const AuthContext = createContext(); >> frontend\contexts\AuthContext.js
echo export const AuthProvider = ({children}) =^> children; >> frontend\contexts\AuthContext.js
echo export const useAuth = () =^> ({}); >> frontend\contexts\AuthContext.js

echo 'use client'; > frontend\contexts\ThemeContext.js
echo import { createContext, useContext } from 'react'; >> frontend\contexts\ThemeContext.js
echo const ThemeContext = createContext(); >> frontend\contexts\ThemeContext.js
echo export const ThemeProvider = ({children}) =^> children; >> frontend\contexts\ThemeContext.js
echo export const useTheme = () =^> ({theme: 'light', toggleTheme: () =^> {}}); >> frontend\contexts\ThemeContext.js

REM Create minimal components
mkdir frontend\components\cart >nul 2>&1
echo export default function CartDrawer() { return null; } > frontend\components\cart\CartDrawer.js

mkdir frontend\components\layout >nul 2>&1  
echo export default function Navbar() { return React.createElement('nav', null, 'Navbar'); } > frontend\components\layout\Navbar.js
echo export default function Footer() { return React.createElement('footer', null, 'Footer'); } > frontend\components\layout\Footer.js

mkdir frontend\components\home >nul 2>&1
echo export default function HeroSection() { return React.createElement('div', null, 'Hero'); } > frontend\components\home\HeroSection.js
echo export default function CategoryGrid() { return React.createElement('div', null, 'Categories'); } > frontend\components\home\CategoryGrid.js
echo export default function FeaturedProducts() { return React.createElement('div', null, 'Products'); } > frontend\components\home\FeaturedProducts.js
echo export default function DeliveryFeatures() { return React.createElement('div', null, 'Features'); } > frontend\components\home\DeliveryFeatures.js
echo export default function ProductCarousel() { return React.createElement('div', null, 'Carousel'); } > frontend\components\home\ProductCarousel.js
echo export default function NewsletterSignup() { return React.createElement('div', null, 'Newsletter'); } > frontend\components\home\NewsletterSignup.js
echo export default function AntiFlipkartFeatures() { return React.createElement('div', null, 'Comparison'); } > frontend\components\home\AntiFlipkartFeatures.js

echo.
echo ✅ Minimal files created!
echo.

echo Starting servers...
cd backend
start cmd /k "python app.py"
cd ..\frontend
start cmd /k "npm run dev"
cd ..

timeout /t 15
start http://localhost:3000

echo.
echo Simple version ready!
echo Website: http://localhost:3000
pause