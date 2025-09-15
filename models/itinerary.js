const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StopSchema = new Schema({
    campground: {
        type: Schema.Types.ObjectId,
        ref: 'Campground',
        required: true
    },
    startDate: Date,
    endDate: Date,
    notes: String
});

const ItinerarySchema = new Schema({
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'User' },
    collaborators: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    stops: [StopSchema],
    public: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Itinerary', ItinerarySchema);
