# 🚀 Shopy4Kart Setup Guide

## Quick Start (Windows)

1. **Run the automated setup:**
   ```cmd
   start_project.bat
   ```

2. **Or manually start each service:**

### Backend Setup
```cmd
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Setup
```cmd
cd frontend
npm install
npm run dev
```

## Access Your Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Initialize Sample Data:** http://localhost:5000/api/init-data

## 🧪 Test the Setup

Run the test script to verify everything is working:
```cmd
python quick_test.py
```

## 📱 Features to Test

1. **Browse Products**
   - Visit the homepage
   - Click on categories
   - Use the search functionality

2. **User Authentication**
   - Register a new account at `/auth/register`
   - Login at `/auth/login`
   - Test dark/light mode toggle

3. **Shopping Cart**
   - Add products to cart
   - View cart contents
   - Update quantities

4. **Responsive Design**
   - Test on different screen sizes
   - Check mobile navigation

## 🔧 Troubleshooting

### Backend Issues
- **Port 5000 in use:** Change port in `backend/app.py`
- **MongoDB not running:** Install MongoDB locally or use MongoDB Atlas
- **Dependencies missing:** Run `pip install -r requirements.txt`

### Frontend Issues
- **Port 3000 in use:** Next.js will prompt for alternative port
- **Dependencies missing:** Run `npm install`
- **API connection issues:** Check backend is running on port 5000

## 🎯 Key Features Implemented

### ✅ Backend (Flask)
- RESTful API endpoints
- JWT authentication
- MongoDB integration
- AI-powered image generation
- Cart and order management
- Product CRUD operations

### ✅ Frontend (Next.js)
- Modern responsive UI
- Dark/Light mode
- Real-time cart updates
- User authentication
- Product browsing
- Animated components

### 🔄 In Progress
- Payment integration
- Real-time notifications
- Advanced search
- Admin dashboard

## 📦 Project Structure

```
shopy4kart/
├── backend/              # Flask API server
│   ├── app.py           # Main application
│   ├── requirements.txt # Python dependencies
│   ├── .env            # Environment variables
│   └── static/         # Static files & images
├── frontend/            # Next.js application
│   ├── app/            # App router pages
│   ├── components/     # React components
│   ├── contexts/       # React contexts
│   ├── lib/           # Utilities & API client
│   └── package.json   # Node dependencies
├── start_project.bat   # Windows startup script
├── start_project.sh    # Linux/Mac startup script
└── README.md          # Documentation
```

## 🚀 Next Steps

1. **Initialize Sample Data:** Visit http://localhost:5000/api/init-data
2. **Test User Flow:** Register → Browse → Add to Cart → Checkout
3. **Explore Features:** Dark mode, categories, search, cart
4. **Customize:** Modify colors, add features, enhance UI

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running (for production)
4. Check port availability (5000 for backend, 3000 for frontend)

---

**Happy Shopping with Shopy4Kart! 🛒✨**