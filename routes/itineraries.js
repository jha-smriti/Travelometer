const express = require('express');
const router = express.Router();
const itineraries = require('../controllers/itineraries');
const catchAsync = require('../utils/catchAsync');
const { isLoggedIn, isAuthor } = require('../middleware');

router.route('/')
    .get(catchAsync(itineraries.index))
    .post(isLoggedIn, catchAsync(itineraries.createItinerary));

router.get('/new', isLoggedIn, itineraries.renderNewForm);

router.route('/:id')
    .get(catchAsync(itineraries.showItinerary))
    .put(isLoggedIn, catchAsync(itineraries.updateItinerary))
    .delete(isLoggedIn, catchAsync(itineraries.deleteItinerary));

module.exports = router;
