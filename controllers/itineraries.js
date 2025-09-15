const Itinerary = require('../models/itinerary');
const Campground = require('../models/campground');

module.exports.index = async (req, res) => {
    // show public itineraries and the user's own
    const publicItineraries = await Itinerary.find({ public: true }).populate('author');
    let mine = [];
    if (req.user) {
        mine = await Itinerary.find({ $or: [{ author: req.user._id }, { collaborators: req.user._id }] }).populate('author');
    }
    res.render('itineraries/index', { publicItineraries, mine });
};

module.exports.renderNewForm = (req, res) => {
    res.render('itineraries/new');
};

module.exports.createItinerary = async (req, res) => {
    const itinerary = new Itinerary(req.body.itinerary);
    itinerary.author = req.user._id;
    await itinerary.save();
    req.flash('success', 'Created new itinerary');
    res.redirect(`/itineraries/${itinerary._id}`);
};

module.exports.showItinerary = async (req, res) => {
    const itinerary = await Itinerary.findById(req.params.id).populate({ path: 'stops.campground' }).populate('author collaborators');
    if (!itinerary) {
        req.flash('error', 'Cannot find that itinerary');
        return res.redirect('/itineraries');
    }
    res.render('itineraries/show', { itinerary });
};

module.exports.updateItinerary = async (req, res) => {
    const { id } = req.params;
    const itin = await Itinerary.findByIdAndUpdate(id, { ...req.body.itinerary });
    req.flash('success', 'Updated itinerary');
    res.redirect(`/itineraries/${id}`);
};

module.exports.deleteItinerary = async (req, res) => {
    const { id } = req.params;
    await Itinerary.findByIdAndDelete(id);
    req.flash('success', 'Deleted itinerary');
    res.redirect('/itineraries');
};
