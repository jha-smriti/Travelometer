const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Campground = require('../models/campground');
const catchAsync = require('../utils/catchAsync');
const { isLoggedIn } = require('../middleware');

// Toggle favorite
router.post('/:id/toggle', isLoggedIn, catchAsync(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(req.user._id);
    const idx = user.favorites.findIndex(f => f.equals(id));
    let action;
    if (idx === -1) {
        user.favorites.push(id);
        await user.save();
        action = 'added';
        req.flash('success', 'Added to favorites');
    } else {
        user.favorites.splice(idx, 1);
        await user.save();
        action = 'removed';
        req.flash('success', 'Removed from favorites');
    }
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.json({ status: 'ok', action });
    }
    res.redirect(`/campgrounds/${id}`);
}));

// GET user's favorites page
router.get('/', isLoggedIn, catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id).populate('favorites');
    res.render('favorites/index', { favorites: user.favorites });
}));

module.exports = router;
