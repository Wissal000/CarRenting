import prisma from "../../src/prisma.js";

// 1️⃣ Get all favorite cars of the logged-in user
export const getFavoriteCars = async (req, res) => {
  try {
    const userId = req.authUserId; // from auth middleware

    const userWithFavorites = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        favoriteCars: true,
      },
    });

    res.status(200).json(userWithFavorites.favoriteCars);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch favorite cars" });
  }
};

// 2️⃣ Add a car to favorites
export const addFavoriteCar = async (req, res) => {
  try {
    const userId = req.authUserId;
    const { carId } = req.params;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        favoriteCars: {
          connect: { id: carId }, // link the car to favorites
        },
      },
      select: {
        favoriteCars: true,
      },
    });

    res.status(200).json({ message: "Car added to favorites", favoriteCars: updatedUser.favoriteCars });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add car to favorites" });
  }
};

// 3️⃣ Remove a car from favorites
export const removeFavoriteCar = async (req, res) => {
  try {
    const userId = req.authUserId;
    const { carId } = req.params;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        favoriteCars: {
          disconnect: { id: carId }, // unlink the car
        },
      },
      select: {
        favoriteCars: true,
      },
    });

    res.status(200).json({ message: "Car removed from favorites", favoriteCars: updatedUser.favoriteCars });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to remove car from favorites" });
  }
};
