import * as Comment from '../models/Comment.js'

// Get comments by post ID
export const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params
    const comments = await Comment.findByPostId(postId)
    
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

// Get user's own comments
export const getUserComments = async (req, res) => {
  try {
    const userId = req.user.id // From auth middleware
    const comments = await Comment.findByUserId(userId)
    
    res.json({
      success: true,
      data: comments,
      message: 'User comments retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching user comments:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user comments'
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
    const { content } = req.body
    const { postId } = req.params
    const userId = req.user.id // From auth middleware
    
    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Content is required'
      })
    }
    
    // Check if post exists
    const postExists = await Comment.postExists(postId)
    if (!postExists) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      })
    }
    
    const newComment = await Comment.create({
      content
    }, userId, postId)
    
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

// Update comment (user can only update their own comments)
export const updateComment = async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body
    const userId = req.user.id // From auth middleware
    
    // Check if comment exists and belongs to user
    const commentBelongsToUser = await Comment.belongsToUser(id, userId)
    if (!commentBelongsToUser) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found or you do not have permission to update it'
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

// Delete comment (user can only delete their own comments)
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id // From auth middleware
    
    // Check if comment exists and belongs to user
    const commentBelongsToUser = await Comment.belongsToUser(id, userId)
    if (!commentBelongsToUser) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found or you do not have permission to delete it'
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