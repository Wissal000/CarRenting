import prisma from "../../src/prisma.js";
import { minioClient } from "../../minioClient.js";
import path from "path";
import crypto from "crypto";

// create
export const createCar = async (req, res) => {
  try {
    const {
      brand,
      model,
      year,
      pricePerDay,
      category,
      fuelType,
      transmission,
      plateNumber,
      color,
      seats,
      mileage,
      airConditioning,
    } = req.body;

    if (
      !brand ||
      !model ||
      !year ||
      !pricePerDay ||
      !category ||
      !fuelType ||
      !transmission
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let imageUrl = null;

    // Handle file upload
    if (req.file) {
      const fileExtension = path.extname(req.file.originalname); // preserve extension
      const fileName = crypto.randomBytes(16).toString("hex") + fileExtension;

      // Upload to MinIO
      await minioClient.putObject("cars", fileName, req.file.buffer, {
        contentType: req.file.mimetype,
      });

      // Set public URL
      imageUrl = `http://localhost:9000/cars/${fileName}`;
    }

    const car = await prisma.car.create({
      data: {
        brand,
        model,
        year: Number(year),
        pricePerDay: Number(pricePerDay),
        category,
        fuelType,
        transmission,
        imageUrl,
        plateNumber: plateNumber || null,
        color: color || null,
        seats: seats ? Number(seats) : null,
        mileage: mileage ? Number(mileage) : null,
        airConditioning:
          airConditioning === undefined
            ? undefined
            : airConditioning === "true" || airConditioning === true,
      },
    });

    res.status(201).json(car);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create car" });
  }
};

//getAllCars
export const getAllCars = async (req, res) => {
  try {
    const cars = await prisma.car.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(cars);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch cars" });
  }
};

//delete car
export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the car first
    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    // OPTIONAL: delete the image from MinIO
    if (car.imageUrl) {
      const fileName = car.imageUrl.split("/").pop(); // get the filename from URL
      await minioClient.removeObject("cars", fileName);
    }

    // Soft delete the car
    await prisma.car.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete car" });
  }
};

export const updateCarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;

    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({ error: "isAvailable must be boolean" });
    }

    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) return res.status(404).json({ error: "Car not found" });

    const updatedCar = await prisma.car.update({
      where: { id },
      data: { isAvailable },
    });

    res.status(200).json(updatedCar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update car status" });
  }
};

// Get only available cars (with brand + price filter for customers)
export const getAvailableCars = async (req, res) => {
  try {
    const { brand, minPrice, maxPrice } = req.query;

    const cars = await prisma.car.findMany({
      where: {
        isAvailable: true,
        deletedAt: null,

        ...(brand && {
          brand: {
            contains: brand,
            mode: "insensitive",
          },
        }),

        ...(minPrice || maxPrice
          ? {
              pricePerDay: {
                ...(minPrice && { gte: Number(minPrice) }),
                ...(maxPrice && { lte: Number(maxPrice) }),
              },
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(cars);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch available cars" });
  }
};

// Get total count of cars
export const getCarsCount = async (req, res) => {
  try {
    const count = await prisma.car.count();

    return res.status(200).json({ count });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// update car info
export const updateCar = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      brand,
      model,
      year,
      pricePerDay,
      category,
      fuelType,
      transmission,
      airConditioning,
      plateNumber,
      color,
      seats,
      mileage, 
    } = req.body;

    const car = await prisma.car.findUnique({
      where: { id },
    });

    if (!car || car.deletedAt) {
      return res.status(404).json({ error: "Car not found" });
    }

    let imageUrl = car.imageUrl;

    // if a new image is uploaded
    if (req.file) {
      // delete old image if exists
      if (car.imageUrl) {
        const oldFile = car.imageUrl.split("/").pop();
        await minioClient.removeObject("cars", oldFile);
      }

      const fileExtension = path.extname(req.file.originalname);
      const fileName = crypto.randomBytes(16).toString("hex") + fileExtension;

      await minioClient.putObject("cars", fileName, req.file.buffer, {
        contentType: req.file.mimetype,
      });

      imageUrl = `http://localhost:9000/cars/${fileName}`;
    }

    const updatedCar = await prisma.car.update({
      where: { id },
      data: {
        brand,
        model,
        year: year ? Number(year) : undefined,
        pricePerDay: pricePerDay ? Number(pricePerDay) : undefined,
        category,
        fuelType,
        transmission,
        imageUrl,
        plateNumber: plateNumber || null,
        color: color || null,
        seats: seats ? Number(seats) : null,
        mileage: mileage ? Number(mileage) : null,
        airConditioning:
          airConditioning === undefined
            ? undefined
            : airConditioning === "true" || airConditioning === true,
      },
    });

    return res.status(200).json(updatedCar);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to update car" });
  }
};

// get car by id
export const getCarById = async (req, res) => {
  try {
    const { id } = req.params;

    const car = await prisma.car.findFirst({
      where: {
        id,
        deletedAt: null, // ignore soft-deleted cars
      },
    });

    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    return res.status(200).json(car);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch car" });
  }
};
