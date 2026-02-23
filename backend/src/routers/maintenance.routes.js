import express from 'express';
import * as maintenanceController from '../controllers/maintenance.controller.js';

const router = express.Router();

//create a maintenance record
router.post("/", maintenanceController.createMaintenance);
//get all maintenance records
router.get("/", maintenanceController.getAllMaintenance);
//delete a maintenance record
router.delete("/:id", maintenanceController.deleteMaintenance);
//update a maintenance record
router.put("/:id", maintenanceController.updateMaintenance);

export default router;