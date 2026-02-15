import express from "express";
import { getFavoriteCars, addFavoriteCar, removeFavoriteCar } from "../controllers/fav.controller.js";
import { authMiddleware } from '../middlewares/auth.js';

const router = express.Router();

// Get all favorite cars of the logged-in user
router.get("/", authMiddleware, getFavoriteCars);

// Add a car to favorites
router.post("/:carId", authMiddleware, addFavoriteCar);

// Remove a car from favorites
router.delete("/:carId", authMiddleware, removeFavoriteCar);

export default router;