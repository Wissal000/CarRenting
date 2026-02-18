import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import carRoutes from '../src/routers/car.routes.js';
import bookingRoutes from '../src/routers/booking.routes.js';
import authRoutes from '../src/routers/auth.routes.js';
import favRoutes from '../src/routers/fav.routes.js';
import maintenanceRoutes from '../src/routers/maintenance.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();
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