<<<<<<< HEAD
# Shopy4Kart - Ultra-Fast E-commerce Platform

🚀 **A modern, full-stack e-commerce platform with 10-minute delivery simulation**

Built with Next.js, Flask, MongoDB, and AI-powered product image generation.

## 🌟 Features

### Frontend (Next.js)
- **Modern UI/UX** with Tailwind CSS and Framer Motion animations
- **Dark/Light mode** toggle
- **Responsive design** for all devices
- **Real-time cart** updates with context API
- **Product search** and filtering
- **Category browsing** with animated cards
- **User authentication** with JWT
- **Order tracking** with delivery simulation
- **Wishlist functionality**

### Backend (Flask)
- **RESTful API** with comprehensive endpoints
- **JWT authentication** for secure access
- **AI-powered image generation** for products
- **MongoDB integration** for scalable data storage
- **Cart and order management**
- **Product CRUD operations**
- **User management** and profiles

### Key Highlights
- ⚡ **10-minute delivery simulation**
- 🤖 **Auto-generated product images**
- 🛒 **Real-time shopping cart**
- 🔐 **Secure authentication**
- 📱 **Mobile-first design**
- 🎨 **Beautiful animations**

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Flask** - Python web framework
- **PyMongo** - MongoDB integration
- **Pillow** - Image processing
- **Flask-JWT-Extended** - Authentication
- **Flask-CORS** - Cross-origin support

### Database
- **MongoDB** - Document-based NoSQL database

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.8+
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables**
   ```bash
   # Copy .env file and update with your settings
   cp .env.example .env
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Run the Flask server**
   ```bash
   python app.py
   ```
   Server will start at `http://localhost:5000`

6. **Initialize sample data**
   ```bash
   curl -X POST http://localhost:5000/api/init-data
   ```

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   App will open at `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (auth required)
- `GET /api/categories` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:id` - Update cart item
- `DELETE /api/cart/remove/:id` - Remove cart item

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order

### Utilities
- `POST /api/init-data` - Initialize sample data

## 🎨 UI Components

### Layout Components
- **Navbar** - Navigation with search, cart, user menu
- **Footer** - Company info, links, contact details

### Home Page Components
- **HeroSection** - Animated landing section
- **CategoryGrid** - Product categories with icons
- **FeaturedProducts** - Product showcase with cart functionality
- **DeliveryFeatures** - Service highlights
- **ProductCarousel** - Trending products slider
- **NewsletterSignup** - Email subscription with benefits

### Features
- **Responsive design** for all screen sizes
- **Dark/Light mode** with system preference detection
- **Smooth animations** with Framer Motion
- **Loading states** and skeleton screens
- **Error handling** with toast notifications

## 🔧 Development Features

### Code Quality
- **TypeScript** for type safety
- **ESLint** configuration
- **Responsive breakpoints**
- **Component-based architecture**

### State Management
- **Context API** for global state
- **Custom hooks** for reusable logic
- **Local storage** integration
- **Cookie-based** authentication

### Styling
- **Tailwind CSS** utility classes
- **Custom animations** and transitions
- **Gradient effects** and glassmorphism
- **Consistent design system**

## 📦 Project Structure

```
shopy4kart/
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── home/
│   │   └── layout/
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── CartContext.tsx
│   │   └── ThemeContext.tsx
│   └── lib/
│       └── api.ts
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env
│   └── static/
└── README.md
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
npm run start
```

### Backend (Heroku/Render)
```bash
pip install gunicorn
gunicorn app:app
```

### Environment Variables
```bash
# Backend
FLASK_ENV=production
JWT_SECRET_KEY=your-production-secret
MONGODB_URI=your-mongodb-atlas-uri

# Frontend
NEXT_PUBLIC_API_URL=your-backend-url
```

## 🎯 Future Enhancements

- [ ] **Real-time notifications** with WebSocket
- [ ] **Payment integration** (Stripe/PayPal)
- [ ] **Advanced search** with Elasticsearch
- [ ] **Product reviews** and ratings system
- [ ] **Admin dashboard** for inventory management
- [ ] **Multi-language** support
- [ ] **Progressive Web App** features
- [ ] **Real AI image generation** with DALL-E/Stable Diffusion

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **Tailwind CSS** for the utility-first approach
- **Framer Motion** for smooth animations
- **Flask** community for the lightweight backend framework
- **MongoDB** for the flexible database solution

---

**Made with ❤️ for the future of e-commerce**

🚀 **Start shopping in 10 minutes!**
=======
# SHOPY4KART
>>>>>>> 8b6d90a75e6e857a5b26dc165ce0dfab3dcfbe28
