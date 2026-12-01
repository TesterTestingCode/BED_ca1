const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');

router.get('/', controller.readAllUser);
router.post('/', controller.usernameConflict,controller.createNewUser, controller.readUserByIdOgRows);

router.get('/rankings/points', controller.rankUsersByPoints); 
router.get('/rankings/wealth', controller.rankUsersByWealth); 
router.get('/rankings/pets', controller.rankUsersByNumOfPets); 

router.get('/:id', controller.readUserByIdOgRows);
router.put('/:id', controller.usernameConflict,controller.updateUserById, controller.readUserByIdOgRows);

// pet

router.get('/:id/pets', controller.readAllPetsOwned); 
router.get('/:id/pets/pet-equipped', controller.readPetEquipedByUser, controller.readPetById); 
router.put('/:id/pets/:pet_id', controller.checkPetById, controller.updateUserPet, controller.readUserById); 

module.exports = router;