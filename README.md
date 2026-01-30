# Blog App

A simple blog application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Sign up / Sign in)
- Create, read, and manage blog posts
- Comment on blog posts
- Image upload support

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **View Engine:** EJS
- **Authentication:** JWT

## Installation

```bash
# Clone the repository
git clone https://github.com/Rishiprasadraut/Blog_app.git

# Install dependencies
npm install

# Run the application
npm start
```

## Project Structure

```
├── models/         # Database models (User, Blog, Comment)
├── routes/         # API routes
├── views/          # EJS templates
├── middlewares/    # Authentication middleware
├── services/       # Authentication services
├── public/         # Static files (images, uploads)
└── app.js          # Main application file
```

## License

MIT
