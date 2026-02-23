import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
dotenv.config();
import carRoutes from '../src/routers/car.routes.js';
import bookingRoutes from '../src/routers/booking.routes.js';
import authRoutes from '../src/routers/auth.routes.js';
import favRoutes from '../src/routers/fav.routes.js';
import maintenanceRoutes from '../src/routers/maintenance.routes.js';

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Import car routes
app.use('/api/cars',carRoutes);

//import auth routes
app.use('/api/auth',authRoutes);

// Import booking routes
app.use('/api/bookings', bookingRoutes);

//import fav routes
app.use('/api/favorites', favRoutes);

//import maintenance routes
app.use('/api/maintenance', maintenanceRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})