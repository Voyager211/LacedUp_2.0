const express = require('express');
const router = express.Router();
const landingController = require('../../controllers/user/landingController');

router.get('/', landingController.loadLandingPage);



router.get('/pageNotFound', landingController.pageNotFound);

module.exports = router;