const express = require('express');
const router = express.Router();

const userRoutes = require('./userRoutes');
router.use("/users", userRoutes);

const challengeRoutes = require('./challengeRoutes');
router.use("/challenges",challengeRoutes);

const shopRoutes = require('./shopRoutes');
router.use("/shops",shopRoutes);

module.exports = router;