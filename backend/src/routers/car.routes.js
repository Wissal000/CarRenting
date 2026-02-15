import express from 'express';
import * as carController from '../controllers/car.controller.js';
import { upload } from '../middlewares/upload.js';

const router = express.Router();

//create a car
router.post('/', upload.single("image"), carController.createCar);

//get all cars
router.get('/', carController.getAllCars);

//delete a car
router.delete('/:id', carController.deleteCar);

//update car availability status
router.patch("/status/:id", carController.updateCarStatus);

//get available cars
router.get('/available', carController.getAvailableCars);

//get number of cars
router.get('/count', carController.getCarsCount);

//update car details
router.put('/:id', upload.single("image"), carController.updateCar);

//get car by id
router.get('/:id', carController.getCarById);

export default router;
