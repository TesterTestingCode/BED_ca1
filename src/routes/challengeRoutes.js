const express = require('express');
const router = express.Router();

const controller = require('../controllers/challengeController');
const userController = require('../controllers/userController')


router.get('/', controller.readAllChallenges);
router.post('/', controller.createNewChallenge, controller.readChallengeById);

router.put('/:id', controller.checkChallengeById,controller.updateChallengeById, controller.readChallengeById);
router.delete('/:id', controller.deleteChallengeById, controller.removeCompletionById);
router.post('/:id', controller.createNewRecord, controller.readChallengeById, userController.readUserById, userController.readPetById, userController.addPointsToUser, userController.updatePet, controller.readRecordById);
router.get('/:id',controller.readRecordByChallenge);

module.exports = router;