import express from 'express';
import * as bookingController from '../controllers/booking.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = express.Router();

// Create a new booking
router.post('/', authMiddleware, bookingController.createBooking);

// Get all bookings (admin only)
router.get('/', bookingController.getAllBookings);

// Get bookings of the authenticated user
router.get('/me', authMiddleware, bookingController.getMyBookings);

//get number of bookings
router.get('/count', bookingController.getBookingsCount);

//update booking status (admin only)
router.patch('/:id/status', bookingController.updateBookingStatus);

//get total revenue of completed bookings
router.get('/revenue', bookingController.getCompletedRevenue);

export default router;