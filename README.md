# URL Shortener Service

A Bitly-like URL shortener built with Node.js, Express, and MongoDB.

## Features
- Shorten any long URL
- Redirect to original URL via short link
- Track click count (analytics)
- View all shortened URLs
- Simple frontend UI

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- HTML, CSS, JavaScript

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/url/shorten | Shorten a long URL |
| GET | /api/url/all | Get all shortened URLs |
| GET | /api/url/analytics/:code | Get click stats for a URL |
| GET | /:code | Redirect to original URL |