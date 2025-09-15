# TraveloMeter - AI Coding Guidelines

## Project Overview
TraveloMeter is a Node.js/Express MVC web application for campground reviews and discovery, similar to Yelp for campgrounds. Features user authentication, image uploads, map integration, and review systems.

## Architecture & Key Components

### Core Structure
- **Backend**: Express.js with MVC pattern
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js with local strategy
- **File Storage**: Cloudinary for image uploads
- **Maps**: Mapbox for geocoding and display
- **Frontend**: EJS templating with Bootstrap CSS
- **Validation**: Joi schemas with HTML sanitization

### Models (`/models/`)
- `Campground`: Core entity with location, images, reviews, author
- `Review`: User reviews with ratings (1-5 stars) and text
- `User`: Authentication with Passport-Local-Mongoose

### Routes (`/routes/`)
- RESTful routing with Express Router
- Authentication middleware: `isLoggedIn`, `isAuthor`
- Validation middleware: `validateCampground`, `validateReview`

## Critical Patterns & Conventions

### Error Handling
```javascript
// Always wrap async route handlers with catchAsync
router.get('/', catchAsync(campgrounds.index));

// Throw ExpressError for user-facing errors
throw new ExpressError('Page Not Found', 404);
```

### Authentication & Authorization
```javascript
// Check login status
if (!req.isAuthenticated()) {
    req.flash('error', 'You must be signed in first!');
    return res.redirect('/login');
}

// Check ownership
if (!campground.author.equals(req.user._id)) {
    req.flash('error', 'You do not have permission to do that!');
    return res.redirect(`/campgrounds/${id}`);
}
```

### Validation
```javascript
// Use Joi schemas with HTML escaping
module.exports.campgroundSchema = Joi.object({
    campground: Joi.object({
        title: Joi.string().required().escapeHTML(),
        // ...
    }).required()
});

// Apply in middleware
module.exports.validateCampground = (req, res, next) => {
    const { error } = campgroundSchema.validate(req.body);
    if (error) throw new ExpressError(msg, 400);
    next();
};
```

### Database Relationships
```javascript
// Author references
author: {
    type: Schema.Types.ObjectId,
    ref: 'User'
}

// Cascading deletes with post middleware
CampgroundSchema.post('findOneAndDelete', async function (doc) {
    if (doc) {
        await Review.deleteMany({ _id: { $in: doc.reviews } });
    }
});
```

### Image Handling
```javascript
// Cloudinary storage configuration
const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'YelpCamp', // Update for TraveloMeter
        allowedFormats: ['jpeg', 'png', 'jpg']
    }
});

// Virtual thumbnails
ImageSchema.virtual('thumbnail').get(function () {
    return this.url.replace('/upload', '/upload/w_200');
});
```

### Map Integration
```javascript
// Geocoding on save
const geoData = await geocoder.forwardGeocode({
    query: req.body.campground.location,
    limit: 1
}).send();
campground.geometry = geoData.body.features[0].geometry;
```

## Development Workflow

### Environment Setup
1. Install dependencies: `npm install`
2. Set up MongoDB locally or configure `DB_URL`
3. Configure environment variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_KEY`
   - `CLOUDINARY_SECRET`
   - `MAPBOX_TOKEN`
   - `SECRET` (session secret)

### Running the Application
```bash
npm start  # Runs on port 3000
```

### Database Seeding
```javascript
// Run seeds/index.js to populate with sample data
node seeds/index.js
```

## File Upload Patterns
- Use `multer` with Cloudinary storage
- Handle multiple images: `upload.array('image')`
- Support image deletion with Cloudinary API
- Update model with `$pull` for deletions

## View Conventions
- EJS templates with `<% layout('layouts/boilerplate') %>`
- Flash messages: `res.locals.success/error`
- Current user: `res.locals.currentUser`
- Form validation: Bootstrap classes + custom JS

## Security Considerations
- Helmet for security headers
- MongoDB injection protection with `express-mongo-sanitize`
- HTML sanitization in Joi schemas
- HTTPS-only cookies in production
- CSP configuration for Mapbox/Cloudinary/CDNs

## Common Tasks
- **Add new feature**: Create route → controller method → view template
- **Add validation**: Update schema in `schemas.js` → create middleware
- **Add authentication**: Use `isLoggedIn` + `isAuthor` middleware
- **Handle images**: Configure multer → update model → handle deletions
- **Add relationships**: Use ObjectId refs + populate in queries</content>
<parameter name="filePath">c:\Users\KIIT\Desktop\projects\TRAVELOMETER\TraveloMeter\.github\copilot-instructions.md