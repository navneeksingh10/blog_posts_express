# Posts API - MVC Architecture

A RESTful API for managing posts built with Express.js, Prisma ORM, and PostgreSQL using MVC (Model-View-Controller) architecture.

## 📖 API Documentation

**Interactive API Documentation is available at:** `http://localhost:3000/api-docs`

Features:
- ✅ Auto-generated docs for all endpoints
- ✅ Auth token input support with Bearer authentication
- ✅ Schemas for request/response bodies with examples
- ✅ Interactive testing directly from the documentation
- ✅ Organized by tags (Authentication, Posts, Comments, Users, Admin)

See [SWAGGER_DOCS.md](./SWAGGER_DOCS.md) for detailed usage instructions.

## 🏗️ Project Structure

```
myapp/
├── config/
│   └── database.js          # Database and server configuration
├── controllers/
│   └── postController.js     # Business logic for posts
├── middleware/
│   ├── errorHandler.js       # Global error handling
│   └── validation.js         # Request validation
├── models/
│   ├── index.js             # Model exports
│   └── Post.js              # Post model with Prisma operations
├── routes/
│   └── postRoutes.js        # Post route definitions
├── utils/
│   └── database.js          # Prisma client setup
├── prisma/
│   └── schema.prisma        # Database schema
├── server.js                # Main application entry point
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Add your database URL to `.env`:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
   ```

4. Set up the database:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## 📚 API Endpoints

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get post by ID |
| POST | `/posts` | Create new post |
| PUT | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |

### Request/Response Format

All responses follow this format:
```json
{
  "success": true,
  "data": {...},
  "message": "Success message"
}
```

### Example Usage

#### Create a Post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "content": "This is the content of my post",
    "category": "Technology",
    "coverImage": "https://example.com/image.jpg"
  }'
```

#### Get All Posts
```bash
curl http://localhost:3000/posts
```

## 🏛️ Architecture Overview

### Models (`models/`)
- **Post.js**: Contains all database operations for posts using Prisma
- Handles data validation and business logic at the data layer
- Provides static methods for CRUD operations

### Controllers (`controllers/`)
- **postController.js**: Handles HTTP requests and responses
- Contains business logic and request processing
- Returns consistent JSON responses
- Handles error cases and status codes

### Routes (`routes/`)
- **postRoutes.js**: Defines API endpoints and HTTP methods
- Maps routes to controller methods
- Applies middleware for validation and authentication

### Middleware (`middleware/`)
- **validation.js**: Request validation and sanitization
- **errorHandler.js**: Global error handling and 404 responses

### Configuration (`config/`)
- **database.js**: Database and server configuration
- Environment-specific settings

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio
- `npm run db:reset` - Reset database
- `npm run db:seed` - Seed database with sample data

### Adding New Features

1. **New Model**: Create a new file in `models/`
2. **New Controller**: Create a new file in `controllers/`
3. **New Routes**: Create a new file in `routes/` and add to `server.js`
4. **New Middleware**: Create a new file in `middleware/`

## 🛡️ Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: 400 Bad Request
- **Not Found**: 404 Not Found
- **Database Errors**: 500 Internal Server Error
- **Prisma Errors**: Handled specifically (P2002, P2025, etc.)

## 📝 Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## 🧪 Testing

To add tests, create a `tests/` directory and use your preferred testing framework (Jest, Mocha, etc.).

## 📦 Production Deployment

1. Set `NODE_ENV=production`
2. Ensure database is properly configured
3. Run `npm start` to start the production server

## 🤝 Contributing

1. Follow the MVC architecture pattern
2. Add validation for new endpoints
3. Include error handling
4. Update documentation

## 📄 License

This project is licensed under the ISC License. 