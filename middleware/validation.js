// Validation middleware for post creation
export const validateCreatePost = (req, res, next) => {
  const { title, content } = req.body
  
  if (!title || title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Title is required and cannot be empty'
    })
  }
  
  if (!content || content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Content is required and cannot be empty'
    })
  }
  
  // Sanitize the input
  req.body.title = title.trim()
  req.body.content = content.trim()
  
  next()
}

// Validation middleware for post update
export const validateUpdatePost = (req, res, next) => {
  const { title, content } = req.body
  
  if (title !== undefined && title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Title cannot be empty if provided'
    })
  }
  
  if (content !== undefined && content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Content cannot be empty if provided'
    })
  }
  
  // Sanitize the input
  if (title !== undefined) {
    req.body.title = title.trim()
  }
  if (content !== undefined) {
    req.body.content = content.trim()
  }
  
  next()
}

// Validation middleware for comment creation
export const validateCreateComment = (req, res, next) => {
  const { content } = req.body
  
  if (!content || content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Comment content is required and cannot be empty'
    })
  }
  
  // Sanitize the input
  req.body.content = content.trim()
  
  next()
}

// Validation middleware for comment update
export const validateUpdateComment = (req, res, next) => {
  const { content } = req.body
  
  if (content !== undefined && content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Comment content cannot be empty if provided'
    })
  }
  
  // Sanitize the input
  if (content !== undefined) {
    req.body.content = content.trim()
  }
  
  next()
}

// Validation middleware for ID parameter
export const validateId = (req, res, next) => {
  const { id } = req.params
  
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID parameter'
    })
  }
  
  next()
}

// Flexible validation middleware for any parameter
export const validateParam = (paramName) => {
  return (req, res, next) => {
    const paramValue = req.params[paramName]
    
    if (!paramValue || isNaN(parseInt(paramValue))) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} parameter`
      })
    }
    
    next()
  }
} 