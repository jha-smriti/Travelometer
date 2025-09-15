# TraveloMeter

TraveloMeter is a Node.js + Express web application for creating and discovering campgrounds (a small Yelp-like app). It uses MongoDB (via Mongoose) for data storage, EJS for server-side views, Passport for authentication, Cloudinary for image hosting, and Mapbox for geocoding and maps.

## Quick summary
- Server: Express.js (entry: `app.js`)
- Views: EJS templates in `views/`
- Database: MongoDB via Mongoose (`models/`)
- Authentication: Passport.js with `passport-local-mongoose` (`models/user.js`)
- Image uploads: multer + Cloudinary (`cloudinary/` and `routes/*` use `upload.array('image')`)
- Geocoding: Mapbox (controllers use `@mapbox/mapbox-sdk`)

## Features
- CRUD for campgrounds (title, location, price, description, images)
- User registration and login with sessions and flash messages
- Mapbox geocoding + map display for campground locations
- Reviews with ratings and ownership-based deletion
- Server-side validation (Joi) and HTML sanitization

## Prerequisites
- Node.js (14+ recommended)
- npm
- MongoDB (local or remote)

## Setup
1. Clone the repository

```powershell
git clone https://github.com/jha-smriti/TraveloMeter.git
cd TraveloMeter
```

2. Install dependencies

```powershell
npm install
```

3. Create a `.env` file in the project root (or set environment variables) with these values:

- `DB_URL` — MongoDB connection string (example: `mongodb://localhost:27017/takeatrip`)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_KEY`, `CLOUDINARY_SECRET` — for image uploads
- `MAPBOX_TOKEN` — Mapbox access token (geocoding + maps)
- `SECRET` — a session secret for express-session

Example `.env` (do not commit):

```text
DB_URL=mongodb://localhost:/
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_KEY=your-key
CLOUDINARY_SECRET=your-secret
MAPBOX_TOKEN=pk.your_mapbox_token
SECRET=someStrongSecret
```

4. Run the app

```powershell
npm start
# Visit http://localhost:3000
```

## Seeds (optional)
Populate the DB with sample campgrounds:

```powershell
node seeds/index.js
```

This script expects a local MongoDB instance unless you set `DB_URL`.

## Useful files & locations
- `app.js` — application entry, middleware, session, passport setup
- `routes/` — route declarations (`campgrounds.js`, `reviews.js`, `users.js`)
- `controllers/` — request handlers (keep business logic here)
- `models/` — Mongoose schemas (`campground.js`, `review.js`, `user.js`)
- `cloudinary/` — Cloudinary config and Multer storage
- `schemas.js` — Joi validation schemas used in middleware
- `middleware.js` — project-specific middlewares (auth, validation, ownership checks)

## Development tips
- Wrap async controller functions with `catchAsync` (project already uses this pattern).
- Use `req.flash('error'|'success', ...)` and check `res.locals` in views for messages.
- When adding image uploads use `upload.array('image')` and remember to delete removed images from Cloudinary.

## Security notes
- Helmet is configured with a restrictive CSP; add any external CDN URLs used by new features to `app.js` CSP lists (scriptSrcUrls, styleSrcUrls, connectSrcUrls, imgSrc, etc.).
- Inputs are sanitized via a Joi extension that strips HTML; continue that pattern for new fields.

## Troubleshooting
- If you see DB connection errors, confirm `DB_URL` and MongoDB service.
- If maps don't load, verify `MAPBOX_TOKEN` and check the CSP in `app.js` for `api.mapbox.com` entries.

## Suggested next features (short list)
- See the repository root `.github/copilot-instructions.md` for AI guidance and project conventions.

---
If you'd like, I can also add a small CONTRIBUTING.md with local dev/debugging commands or wire up a simple test harness.

## Demo: new features in this branch
This branch includes two small features to try locally:

- Favorites (save/unsave): on a campground's show page you can click "Save" to add it to your favorites. The toggle uses AJAX so the page doesn't reload. See `routes/favorites.js`, `public/javascripts/favorites.js` and `views/favorites/index.ejs`.
- Itineraries (scaffold): a lightweight itinerary model and pages exist at `/itineraries` to create and view simple trip plans. See `models/itinerary.js` and `controllers/itineraries.js`.

### Quick demo steps (after `npm install` and with MongoDB running)
1. Seed a test user and sample data:

```powershell
npm run seed:testuser
```

2. Start the server and open the app:

```powershell
npm start
# Open http://localhost:3000
```

3. Login: `test@example.com` / `testpassword` (created by the seed script)
4. Visit a seeded campground, click Save, then visit `/favorites` to see it listed.
5. Visit `/itineraries` to see the seeded itinerary.

## Committing & pushing your changes to GitHub
If you want to push these local changes to your GitHub repository, here are the usual steps (run from the project root):

```powershell
git status
git add .
git commit -m "Add favorites & itineraries scaffold, seed script and demo docs"
git push origin master
```

Notes:
- If your remote repository uses a different default branch (for example `main`) replace `master` in the push command with the correct branch name.
- If you don't have write access to the remote, push to a fork or create a new branch and open a PR.

