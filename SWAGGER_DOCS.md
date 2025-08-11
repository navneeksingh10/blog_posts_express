# Swagger API Documentation

This project now includes comprehensive Swagger API documentation with the following features:

## Features

- ✅ **Auto-generated docs** for all endpoints
- ✅ **Auth token input support** with Bearer token authentication
- ✅ **Schemas for request/response bodies** with detailed examples
- ✅ **Organized by tags** (Authentication, Posts, Comments, Users, Admin)
- ✅ **Interactive testing** directly from the documentation

## Accessing the Documentation

1. Start your server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:3000/api-docs
   ```

## Authentication

Most endpoints require authentication. To use the protected endpoints:

1. First, register or login using the `/auth` or `/auth/login` endpoints
2. Copy the JWT token from the response
3. Click the "Authorize" button at the top of the Swagger UI
4. Enter your token in the format: `Bearer <your-jwt-token>`
5. Click "Authorize" to save the token
6. Now you can test all protected endpoints

## API Endpoints

### Authentication
- `POST /auth` - Register a new user
- `POST /auth/login` - Login user

### Posts
- `GET /posts/my` - Get user's own posts
- `GET /posts/{id}` - Get post by ID
- `POST /posts` - Create a new post
- `PUT /posts/{id}` - Update a post
- `DELETE /posts/{id}` - Delete a post
- `GET /posts/categories` - Get all categories
- `POST /posts/like/{id}` - Like a post
- `GET /posts/likes` - Get user's liked posts

### Comments
- `GET /comments/my` - Get user's own comments
- `GET /comments/{id}` - Get comment by ID
- `GET /comments/posts/{postId}` - Get comments by post ID
- `POST /comments/posts/{postId}` - Create a new comment
- `PUT /comments/{id}` - Update a comment
- `DELETE /comments/{id}` - Delete a comment

### Users
- `GET /users` - Get current user profile
- `PUT /users` - Update current user profile

### Admin (Protected)
- `GET /admin/users` - Get all users
- `DELETE /admin/users/{id}` - Delete a user
- `GET /admin/posts` - Get all posts
- `GET /admin/comments` - Get all comments
- `POST /admin/create-category` - Create a new category

## Request/Response Schemas

The documentation includes detailed schemas for:

- **User**: User profile data
- **Post**: Blog post data with title, content, category, etc.
- **Comment**: Comment data with content and relationships
- **Category**: Category information
- **Like**: Post like relationships
- **AuthResponse**: Authentication response with token
- **SuccessResponse**: Standard success response format
- **ErrorResponse**: Standard error response format

## Testing Endpoints

1. **Try the authentication endpoints first** to get a token
2. **Use the "Try it out" button** on any endpoint to test it
3. **Fill in the required parameters** (path parameters, request body, etc.)
4. **Click "Execute"** to see the actual response
5. **View the response** in the documentation

## Benefits

- **Interactive Testing**: Test endpoints directly from the documentation
- **Clear Examples**: Every endpoint includes example request/response data
- **Authentication Support**: Easy token management for protected endpoints
- **Comprehensive Coverage**: All endpoints are documented with proper schemas
- **Developer Friendly**: Perfect for frontend developers and API consumers

## Customization

The Swagger configuration is in `config/swagger.js`. You can customize:

- API title and description
- Server URLs
- Authentication schemes
- Response schemas
- Documentation styling

The documentation automatically updates when you add new routes with Swagger comments. 