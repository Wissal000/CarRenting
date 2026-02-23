import prisma from "../../src/prisma.js";

// Create maintenance record (admin)
export const createMaintenance = async (req, res) => {
  try {
    const { carId, title, note, cost, date } = req.body;

    if (!carId || !title || !date) {
      return res.status(400).json({ message: "carId, title and date are required" });
    }

    // Check car exists
    const car = await prisma.car.findUnique({
      where: { id: carId },
    });

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    const maintenance = await prisma.maintenance.create({
      data: {
        carId,
        title,
        note,
        cost,
        date: new Date(date),
      },
      include: {
        car: true,
      },
    });

    // Optional (recommended)
    // Mark car as unavailable while in maintenance
    await prisma.car.update({
      where: { id: carId },
      data: { isAvailable: false },
    });

    return res.status(201).json(maintenance);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};


// Get all maintenance records (admin)
export const getAllMaintenance = async (req, res) => {
  try {
    const maintenances = await prisma.maintenance.findMany({
      include: {
        car: true,
      },
      orderBy: {
        date: "desc",
      },
    });

    return res.status(200).json(maintenances);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};


// Delete maintenance (admin)
export const deleteMaintenance = async (req, res) => {
  try {
    const { id } = req.params;

    const maintenance = await prisma.maintenance.findUnique({
      where: { id },
    });

    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    await prisma.maintenance.delete({
      where: { id },
    });

    return res.status(200).json({ message: "Maintenance deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Update maintenance record (admin)
export const updateMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const { carId, title, note, cost, date } = req.body;

    // Check maintenance exists
    const existing = await prisma.maintenance.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    // If carId is being updated → check car exists
    if (carId) {
      const car = await prisma.car.findUnique({
        where: { id: carId },
      });

      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }
    }

    const updated = await prisma.maintenance.update({
      where: { id },
      data: {
        carId: carId ?? existing.carId,
        title: title ?? existing.title,
        note: note ?? existing.note,
        cost: cost === undefined ? existing.cost : cost,
        date: date ? new Date(date) : existing.date,
      },
      include: {
        car: true,
      },
    });

    return res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
