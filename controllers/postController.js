import * as Post from '../models/Post.js'
import * as Category from '../models/Category.js'
import * as Like from '../models/Like.js'

// Get user's own posts
export const getUserPosts = async (req, res) => {
  try {
    const userId = req.user.id
    const posts = await Post.findByUserId(userId)
    
    res.json({
      success: true,
      data: posts,
      message: 'User posts retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching user posts:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user posts'
    })
  }
}

// Get post by ID (user can only access their own posts)
export const getPostById = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    
    const post = await Post.findByIdAndUserId(id, userId)
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found or you do not have permission to access it'
      })
    }
    
    res.json({
      success: true,
      data: post,
      message: 'Post retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching post:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve post'
    })
  }
}

// Create new post
export const createPost = async (req, res) => {
  try {
    const { title, content, coverImage, categoryId } = req.body
    const userId = req.user.id
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required'
      })
    }
    
    const newPost = await Post.create({
      title,
      content,
      coverImage,
      categoryId
    }, userId)
    
    res.status(201).json({
      success: true,
      data: newPost,
      message: 'Post created successfully'
    })
  } catch (error) {
    console.error('Error creating post:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create post'
    })
  }
}

// Update post (user can only update their own posts)
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body
    const userId = req.user.id
    
    // Check if post exists and belongs to user
    const postBelongsToUser = await Post.belongsToUser(id, userId)
    if (!postBelongsToUser) {
      return res.status(404).json({
        success: false,
        message: 'Post not found or you do not have permission to update it'
      })
    }
    
    const updatedPost = await Post.update(id, updateData)
    
    res.json({
      success: true,
      data: updatedPost,
      message: 'Post updated successfully'
    })
  } catch (error) {
    console.error('Error updating post:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update post'
    })
  }
}

// Delete post (user can only delete their own posts)
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    
    // Check if post exists and belongs to user
    const postBelongsToUser = await Post.belongsToUser(id, userId)
    if (!postBelongsToUser) {
      return res.status(404).json({
        success: false,
        message: 'Post not found or you do not have permission to delete it'
      })
    }
    
    await Post.deleteById(id)
    
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting post:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete post'
    })
  }
} 

export const getAllCategories = async(req, res) => {
  try{
    const categories = await Category.findAll()
    res.json({
      success: true,
      data: categories,
      message: 'Categories retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching categories:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve categories'
    })
  }
}

export const likePost = async(req, res) => {
  try{
    const { id } = req.params
    const userId = req.user.id;

    const post = await Like.findByUserIdAndPostId(userId, id)

    if(post){
      const deletedLike = await Like.deleteLike(userId, id)
     return res.json({
        success: true,
        data: deletedLike,
        message: 'Post unliked successfully'
      })
    } else {
      const newLike = await Like.createLike(userId, id)
      return res.json({
        success: true,
        data: newLike,
        message: 'Post liked successfully'
      })
    }
  } catch (error) {
    console.error('Error liking post:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to like post'
    })
  }
}

export const getLikedPosts = async(req, res) => {
  try{
    const userId = req.user.id;

    const likedPosts = await Like.findByUserId(userId)
    return res.json({
      success: true,
      data: likedPosts,
      message: 'Liked posts retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching liked posts:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve liked posts'
    })
  }
}