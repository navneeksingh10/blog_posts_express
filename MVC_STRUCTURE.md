# MVC Architecture Guide

This document explains the MVC (Model-View-Controller) structure implemented in this application and how to extend it using **functions** instead of classes for easier understanding.

## 🏗️ Architecture Overview

### MVC Pattern Explanation

**MVC** stands for **Model-View-Controller**, a software architectural pattern that separates an application into three main logical components:

1. **Model**: Handles data and business logic
2. **View**: Handles the presentation layer (in our case, JSON responses)
3. **Controller**: Handles user input and coordinates between Model and View

In our Express.js API:
- **Models** = Database operations and business logic (as functions)
- **Views** = JSON responses
- **Controllers** = HTTP request/response handling (as functions)

## 📁 Directory Structure

```
myapp/
├── config/           # Configuration files
│   └── database.js   # Database and server config
├── controllers/      # Business logic handlers (functions)
│   ├── postController.js
│   └── userController.js
├── middleware/       # Custom middleware
│   ├── errorHandler.js
│   └── validation.js
├── models/          # Data models and database operations (functions)
│   ├── index.js
│   ├── Post.js
│   └── User.js
├── routes/          # Route definitions
│   ├── postRoutes.js
│   └── userRoutes.js
├── utils/           # Utility functions
│   └── database.js  # Prisma client
├── prisma/          # Database schema
│   └── schema.prisma
└── server.js        # Main application entry point
```

## 🔄 Data Flow

```
HTTP Request → Routes → Controller Function → Model Function → Database
                                    ↓
HTTP Response ← Controller Function ← Model Function ← Database
```

### Example Flow for GET /posts/1:

1. **Route** (`routes/postRoutes.js`): `GET /:id` → `getPostById` function
2. **Controller** (`controllers/postController.js`): `getPostById(req, res)` → calls model function
3. **Model** (`models/Post.js`): `findById(id)` → Prisma query
4. **Database**: Returns post data
5. **Model**: Returns data to controller
6. **Controller**: Formats response and sends JSON
7. **Response**: JSON sent to client

## 🛠️ How to Add New Features

### Step 1: Add Database Schema

First, update your Prisma schema:

```prisma
// prisma/schema.prisma
model Comment {
  id        Int      @id @default(autoincrement())
  content   String
  postId    Int
  userId    Int
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  post      Post     @relation(fields: [postId], references: [id])
  user      User     @relation(fields: [userId], references: [id])
  
  @@map("comments")
}
```

Run migration:
```bash
npm run db:migrate
```

### Step 2: Create Model Functions

```javascript
// models/Comment.js
import prisma from '../utils/database.js'

// Get all comments
export const findAll = async () => {
  return await prisma.comment.findMany({
    include: {
      post: true,
      user: true
    }
  })
}

// Get comment by ID
export const findById = async (id) => {
  return await prisma.comment.findUnique({
    where: { id: parseInt(id) },
    include: {
      post: true,
      user: true
    }
  })
}

// Create new comment
export const create = async (commentData) => {
  return await prisma.comment.create({
    data: {
      content: commentData.content,
      postId: parseInt(commentData.postId),
      userId: parseInt(commentData.userId)
    },
    include: {
      post: true,
      user: true
    }
  })
}

// Update comment
export const update = async (id, updateData) => {
  return await prisma.comment.update({
    where: { id: parseInt(id) },
    data: updateData,
    include: {
      post: true,
      user: true
    }
  })
}

// Delete comment
export const deleteById = async (id) => {
  return await prisma.comment.delete({
    where: { id: parseInt(id) }
  })
}

// Check if comment exists
export const exists = async (id) => {
  const comment = await prisma.comment.findUnique({
    where: { id: parseInt(id) }
  })
  return !!comment
}
```

### Step 3: Create Controller Functions

```javascript
// controllers/commentController.js
import * as Comment from '../models/Comment.js'

// Get all comments
export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.findAll()
    res.json({
      success: true,
      data: comments,
      message: 'Comments retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching comments:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve comments'
    })
  }
}

// Get comment by ID
export const getCommentById = async (req, res) => {
  try {
    const { id } = req.params
    const comment = await Comment.findById(id)
    
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      })
    }
    
    res.json({
      success: true,
      data: comment,
      message: 'Comment retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching comment:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve comment'
    })
  }
}

// Create new comment
export const createComment = async (req, res) => {
  try {
    const { content, postId, userId } = req.body
    
    if (!content || !postId || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Content, postId, and userId are required'
      })
    }
    
    const newComment = await Comment.create({
      content,
      postId,
      userId
    })
    
    res.status(201).json({
      success: true,
      data: newComment,
      message: 'Comment created successfully'
    })
  } catch (error) {
    console.error('Error creating comment:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create comment'
    })
  }
}

// Update comment
export const updateComment = async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body
    
    const commentExists = await Comment.exists(id)
    if (!commentExists) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      })
    }
    
    const updatedComment = await Comment.update(id, updateData)
    
    res.json({
      success: true,
      data: updatedComment,
      message: 'Comment updated successfully'
    })
  } catch (error) {
    console.error('Error updating comment:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update comment'
    })
  }
}

// Delete comment
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params
    
    const commentExists = await Comment.exists(id)
    if (!commentExists) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      })
    }
    
    await Comment.deleteById(id)
    
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting comment:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete comment'
    })
  }
}
```

### Step 4: Create Routes

```javascript
// routes/commentRoutes.js
import express from 'express'
import { 
  getAllComments, 
  getCommentById, 
  createComment, 
  updateComment, 
  deleteComment 
} from '../controllers/commentController.js'
import { validateId } from '../middleware/validation.js'

const router = express.Router()

router.get('/', getAllComments)
router.get('/:id', validateId, getCommentById)
router.post('/', createComment)
router.put('/:id', validateId, updateComment)
router.delete('/:id', validateId, deleteComment)

export default router
```

### Step 5: Add to Server

```javascript
// server.js
import commentRoutes from './routes/commentRoutes.js'

// Add this line with other routes
app.use('/comments', commentRoutes)
```

## 🎯 Best Practices

### 1. Separation of Concerns

- **Models**: Only database operations and business logic (as functions)
- **Controllers**: Only HTTP request/response handling (as functions)
- **Routes**: Only route definitions and middleware
- **Middleware**: Reusable validation and processing

### 2. Function Naming Convention

Use clear, descriptive function names:

```javascript
// Models
export const findAll = async () => { ... }
export const findById = async (id) => { ... }
export const create = async (data) => { ... }
export const update = async (id, data) => { ... }
export const deleteById = async (id) => { ... }
export const exists = async (id) => { ... }

// Controllers
export const getAllItems = async (req, res) => { ... }
export const getItemById = async (req, res) => { ... }
export const createItem = async (req, res) => { ... }
export const updateItem = async (req, res) => { ... }
export const deleteItem = async (req, res) => { ... }
```

### 3. Error Handling

Always use try-catch blocks in controller functions:

```javascript
export const someFunction = async (req, res) => {
  try {
    // Your logic here
    res.json({ success: true, data: result })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({
      success: false,
      message: 'Something went wrong'
    })
  }
}
```

### 4. Consistent Response Format

Always return responses in this format:

```javascript
{
  "success": true/false,
  "data": {...}, // or null
  "message": "Human readable message"
}
```

### 5. Import/Export Pattern

Use named exports for functions:

```javascript
// models/SomeModel.js
export const findAll = async () => { ... }
export const findById = async (id) => { ... }

// controllers/someController.js
import * as SomeModel from '../models/SomeModel.js'

export const getAllItems = async (req, res) => {
  const items = await SomeModel.findAll()
  // ...
}
```

## 🔧 Testing Your New Feature

1. **Test the endpoint**:
   ```bash
   curl http://localhost:3000/comments
   ```

2. **Test validation**:
   ```bash
   curl -X POST http://localhost:3000/comments \
     -H "Content-Type: application/json" \
     -d '{"content": ""}'
   ```

3. **Test error handling**:
   ```bash
   curl http://localhost:3000/comments/999
   ```

## 📚 Benefits of Function-Based Approach

1. **Easier to Understand**: Functions are more straightforward than classes
2. **Better for Beginners**: No need to understand `this`, `static`, or class syntax
3. **More Flexible**: Easy to import specific functions
4. **Tree Shaking**: Better for bundling (only import what you use)
5. **Testing**: Easier to test individual functions
6. **Debugging**: Simpler stack traces

## 🚀 Production Considerations

1. **Environment Variables**: Use `.env` for configuration
2. **Logging**: Add proper logging (Winston, Morgan)
3. **Authentication**: Add JWT or session-based auth
4. **Rate Limiting**: Add rate limiting middleware
5. **CORS**: Configure CORS for frontend integration
6. **Helmet**: Add security headers
7. **Compression**: Add response compression
8. **Monitoring**: Add health checks and monitoring

## 🔄 Migration from Class-Based Structure

If you're migrating from a class-based structure:

1. **Convert Classes to Functions**: Change `class Model` to individual `export const` functions
2. **Update Imports**: Change from `import Model from './Model.js'` to `import * as Model from './Model.js'`
3. **Update Controllers**: Change from `Model.method()` to `Model.method()`
4. **Update Routes**: Import individual functions instead of controller classes

This function-based structure makes your code more beginner-friendly, maintainable, and follows modern JavaScript best practices used in production applications. 