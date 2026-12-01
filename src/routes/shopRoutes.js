const express = require('express');
const router = express.Router();

const controller = require('../controllers/shopController');
const userController = require('../controllers/userController');


// selling pets

router.get('/', controller.readAllPets); 
router.post('/', controller.createNewPet, controller.readPetById); 

router.put('/:id', controller.updatePetById, controller.readPetById); 
router.delete('/:id', controller.deletePetById); 

router.post('/users/:id/pets/:pet_id', controller.readPetById, userController.readUserById, userController.checkPetById,  controller.updateUserCurrency, controller.createNewOwnerRecord, userController.readPetById); 

module.exports = router;

