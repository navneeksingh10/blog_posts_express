import * as User from "../models/User.js";
import * as Post from "../models/Post.js";
import * as Comment from "../models/Comment.js";
import * as Category from "../models/Category.js";

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    const users = await User.findAll();
    res.json({
      success: true,
      data: users,
      message: "Users retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
    });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    const { id } = req.params;

    const userExists = await User.exists(id);
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await User.deleteById(id);

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
  }
};

// Get all posts (admin only - for now, we'll restrict this later)
export const getAllPosts = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    const posts = await Post.findAll()
    res.json({
      success: true,
      data: posts,
      message: 'Posts retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching posts:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve posts'
    })
  }
}

// Get all comments (admin only)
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

export const createCategory = async (req, res) => {
  try{
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const category = await Category.create(name)
    res.json({
      success: true,
      data: category,
      message: 'Category created successfully'
    })
  } catch (error) {
    console.error('Error creating category:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create category'
    })
  }
}

