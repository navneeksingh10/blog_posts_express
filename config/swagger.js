import swaggerJsdoc from 'swagger-jsdoc'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API Documentation',
      version: '1.0.0',
      description: 'A comprehensive API for a blog application with authentication, posts, comments, and user management.',
      contact: {
        name: 'API Support',
        email: 'support@blogapi.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>'
        }
      },
      schemas: {
        // User schemas
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'john_doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            role: { type: 'string', example: 'user' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        UserCreate: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'john_doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            password: { type: 'string', example: 'password123' }
          }
        },
        UserLogin: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            password: { type: 'string', example: 'password123' }
          }
        },
        
        // Post schemas
        Post: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'My First Blog Post' },
            content: { type: 'string', example: 'This is the content of my blog post...' },
            coverImage: { type: 'string', example: 'https://example.com/image.jpg' },
            category: { 
              type: 'object',
              properties: {
                id: { type: 'integer', example: 1 },
                name: { type: 'string', example: 'Technology' }
              }
            },
            authorId: { type: 'integer', example: 1 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        PostCreate: {
          type: 'object',
          required: ['title', 'content'],
          properties: {
            title: { type: 'string', example: 'My First Blog Post' },
            content: { type: 'string', example: 'This is the content of my blog post...' },
            coverImage: { type: 'string', example: 'https://example.com/image.jpg' },
            category: { type: 'string', example: 'Technology' }
          }
        },
        PostUpdate: {
          type: 'object',
          properties: {
            title: { type: 'string', example: 'Updated Blog Post Title' },
            content: { type: 'string', example: 'Updated content...' },
            coverImage: { type: 'string', example: 'https://example.com/new-image.jpg' },
            category: { type: 'string', example: 'Science' }
          }
        },
        
        // Comment schemas
        Comment: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            content: { type: 'string', example: 'Great post!' },
            postId: { type: 'integer', example: 1 },
            userId: { type: 'integer', example: 1 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        CommentCreate: {
          type: 'object',
          required: ['content'],
          properties: {
            content: { type: 'string', example: 'Great post!' }
          }
        },
        
        // Category schemas
        Category: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Technology' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        
        // Like schemas
        Like: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            postId: { type: 'integer', example: 1 },
            userId: { type: 'integer', example: 1 },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        
        // Response schemas
        SuccessResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' },
            message: { type: 'string', example: 'Operation completed successfully' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'An error occurred' }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: {
              type: 'object',
              properties: {
                token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
                user: { $ref: '#/components/schemas/User' }
              }
            },
            message: { type: 'string', example: 'Authentication successful' }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./routes/*.js', './controllers/*.js'] // Path to the API docs
}

export const specs = swaggerJsdoc(options) 