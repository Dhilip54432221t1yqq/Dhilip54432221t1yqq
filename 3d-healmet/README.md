# 🪖 Helmet 3D Showroom

A modern React-based 3D helmet showroom with real-time color customization, 360-degree rotation, and MongoDB Atlas integration.

![React](https://img.shields.io/badge/React-18.2-blue)
![Three.js](https://img.shields.io/badge/Three.js-0.158-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Express](https://img.shields.io/badge/Express-4.18-gray)

## ✨ Features

- 🎨 **Interactive 3D Display** - View helmets in 3D with 360-degree rotation
- 🎨 **Real-time Color Customization** - Customize shell, visor, trim, and logo colors
- 💾 **MongoDB Atlas Integration** - Cloud database for persistent data storage
- 🔄 **Full CRUD Operations** - Create, Read, Update, Delete helmets and color combinations
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🚀 **Modern UI** - Beautiful showroom-style interface

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (free tier works)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 3d-healmet
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Configure Environment Variables**

   Create `server/.env`:
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=5000
   ```

   Create `.env` in root:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the Application**

   Terminal 1 - Backend:
   ```bash
   cd server
   npm run dev
   ```

   Terminal 2 - Frontend:
   ```bash
   npm run dev
   ```

6. **Open Browser**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## 📁 Project Structure

```
3d-healmet/
├── server/                    # Backend Express server
│   ├── models/               # Mongoose models
│   │   ├── Helmet.js
│   │   └── ColorCombination.js
│   ├── routes/               # API routes
│   │   ├── helmetRoutes.js
│   │   └── colorCombinationRoutes.js
│   ├── server.js             # Main server file
│   ├── package.json
│   └── .env                  # MongoDB connection (create this)
├── src/                       # React frontend
│   ├── components/
│   │   ├── Showroom/         # 3D showroom components
│   │   ├── CRUD/             # CRUD management components
│   │   └── Layout/           # Layout components
│   ├── services/
│   │   └── storageService.js # API service layer
│   ├── utils/
│   │   └── threeHelpers.js   # Three.js utilities
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── models/               # Place 3D helmet models here
├── package.json
├── vite.config.js
└── README.md
```

## 🗄️ MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**
   - Create a free M0 cluster
   - Choose your preferred region

3. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Add database name: `/helmet-showroom`

4. **Configure Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Add Connection String to server/.env**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/helmet-showroom?retryWrites=true&w=majority
   ```

## 🎮 Usage

### Adding a Helmet Model

1. Place your 3D helmet model (GLB/GLTF) in `public/models/`
2. Go to "Manage Helmets" page
3. Click "Add New Helmet"
4. Enter:
   - Helmet name
   - Description
   - Model path (e.g., `/models/helmet.glb`)
   - Default colors
5. Click "Create Helmet"

### Customizing Colors

1. In the Showroom, select a helmet
2. Use the color picker to change:
   - **Shell** - Main helmet body
   - **Visor** - Helmet visor
   - **Trim** - Accent trim
   - **Logo** - Logo/branding
3. Colors update in real-time on the 3D model
4. Save your color combination

### Managing Data

- **Helmets**: Create, edit, and delete helmet models
- **Color Combinations**: Save and reuse color schemes
- All data persists in MongoDB Atlas

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **React Three Fiber** - 3D rendering
- **Three.js** - 3D graphics library
- **@react-three/drei** - Useful 3D helpers
- **React Router** - Routing

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB Atlas** - Cloud database

## 📡 API Endpoints

### Helmets
- `GET /api/helmets` - Get all helmets
- `GET /api/helmets/:id` - Get single helmet
- `POST /api/helmets` - Create helmet
- `PUT /api/helmets/:id` - Update helmet
- `DELETE /api/helmets/:id` - Delete helmet

### Color Combinations
- `GET /api/color-combinations` - Get all combinations
- `GET /api/color-combinations/:id` - Get single combination
- `POST /api/color-combinations` - Create combination
- `PUT /api/color-combinations/:id` - Update combination
- `DELETE /api/color-combinations/:id` - Delete combination

## 🔧 Development

### Frontend Development
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd server
npm run dev      # Start with auto-reload
npm start        # Start production server
```

## 📝 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (server/.env)
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

## 🚨 Important Notes

1. **MongoDB Connection**: You must configure your MongoDB Atlas connection string in `server/.env`
2. **Network Access**: Allow IP access in MongoDB Atlas Network Access settings
3. **3D Models**: Place GLB/GLTF files in `public/models/` directory
4. **Environment Files**: Never commit `.env` files to Git (they're in .gitignore)

## 🐛 Troubleshooting

### Backend won't connect to MongoDB
- Check MongoDB Atlas Network Access settings
- Verify connection string in `server/.env`
- Ensure cluster is running in Atlas

### Frontend can't reach API
- Verify backend is running on port 5000
- Check `VITE_API_URL` in root `.env`
- Check browser console for CORS errors

### 3D model not loading
- Verify model path is correct
- Ensure model file exists in `public/models/`
- Check browser console for errors

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ using React, Three.js, and MongoDB Atlas

