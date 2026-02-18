import prisma from "../../src/prisma.js";
import { addDays, differenceInDays } from "date-fns"; // optional for date calculations

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    const authUserId = req.authUserId; // from JWT middleware

    if (!authUserId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const {
      fullName,
      email,
      phone,
      address,
      licenseNo,
      carId,
      startDate,
      endDate,
    } = req.body;

    // Validate required fields
    if (
      !fullName ||
      !email ||
      !phone ||
      !address ||
      !licenseNo ||
      !carId ||
      !startDate ||
      !endDate
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Phone number must be exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {
      return res
        .status(400)
        .json({ message: "Phone number must contain exactly 10 digits" });
    }

    // Check if car exists and is available
    const car = await prisma.car.findUnique({ where: { id: carId } });
    if (!car) return res.status(404).json({ message: "Car not found" });
    if (!car.isAvailable)
      return res.status(400).json({ message: "Car is not available" });

    // Calculate total price using differenceInDays
    const start = new Date(startDate);
    const end = new Date(endDate);

    const diffDays = differenceInDays(end, start);
    if (diffDays <= 0)
      return res
        .status(400)
        .json({ message: "End date must be after start date" });

    const totalPrice = diffDays * car.pricePerDay;

    // Create the booking
    const booking = await prisma.booking.create({
      data: {
        authUserId,
        carId,
        fullName,
        email,
        phone,
        address,
        licenseNo,
        startDate: start,
        endDate: end,
        totalPrice,
        status: "PENDING",
      },
      include: {
        car: true,
      },
    });

    // Optionally mark car as unavailable
    await prisma.car.update({
      where: { id: carId },
      data: { isAvailable: false },
    });

    return res
      .status(201)
      .json({ message: "Booking created successfully", booking });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

//getAll bookings for admin
// Get all bookings with optional filters
export const getAllBookings = async (req, res) => {
  try {
    const { status, carBrand, startDate, endDate } = req.query;

    const where = {};

    if (status) {
      where.status = status;
    }

    // Include car info
    const include = { car: true };

    // Get bookings
    let bookings;

    if (carBrand) {
      // Filter by car brand
      bookings = await prisma.booking.findMany({
        where: {
          ...where,
          car: { brand: { contains: carBrand, mode: "insensitive" } },
        },
        include,
        orderBy: { createdAt: "desc" },
      });
    } else {
      // No brand filter
      bookings = await prisma.booking.findMany({
        where,
        include,
        orderBy: { createdAt: "desc" },
      });
    }

    return res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// get bookings of the authenticated user
export const getMyBookings = async (req, res) => {
  try {
    const authUserId = req.authUserId; // from JWT middleware

    if (!authUserId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const bookings = await prisma.booking.findMany({
      where: {
        authUserId: authUserId,
      },
      include: {
        car: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getBookingsCount = async (req, res) => {
  try {
    const count = await prisma.booking.count();

    return res.status(200).json({ count });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Update booking status (admin)
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // Check if booking exists
    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Update status
    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status },
      include: { car: true },
    });

    return res.status(200).json(updatedBooking);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Total revenue of COMPLETED bookings only
export const getCompletedRevenue = async (req, res) => {
  try {
    const result = await prisma.booking.aggregate({
      where: { status: "COMPLETED" },
      _sum: { totalPrice: true },
    });

    const totalRevenue = result._sum.totalPrice ?? 0;

    return res.status(200).json({ totalRevenue });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
