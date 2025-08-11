import prisma from '../utils/database.js'

// Get all comments
export const findAll = async () => {
  return await prisma.comment.findMany({
    orderBy: {
      createdAt: 'desc'
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  })
}

// Get comment by ID
export const findById = async (id) => {
  return await prisma.comment.findUnique({
    where: {
      id: parseInt(id)
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  })
}

// Get comments by post ID
export const findByPostId = async (postId) => {
  return await prisma.comment.findMany({
    where: {
      postId: parseInt(postId)
    },
    orderBy: {
      createdAt: 'asc'
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  })
}

// Get comments by user ID
export const findByUserId = async (userId) => {
  return await prisma.comment.findMany({
    where: {
      authorId: parseInt(userId)
    },
    orderBy: {
      createdAt: 'desc'
    },
    include: {
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  })
}

// Get comment by ID and user ID (to ensure user owns the comment)
export const findByIdAndUserId = async (commentId, userId) => {
  return await prisma.comment.findFirst({
    where: {
      id: parseInt(commentId),
      authorId: parseInt(userId)
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  })
}

// Create new comment
export const create = async (commentData, authorId, postId) => {
  return await prisma.comment.create({
    data: {
      content: commentData.content,
      authorId: parseInt(authorId),
      postId: parseInt(postId)
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  })
}

// Update comment
export const update = async (id, updateData) => {
  return await prisma.comment.update({
    where: { id: parseInt(id) },
    data: updateData,
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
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

// Check if comment belongs to user
export const belongsToUser = async (commentId, userId) => {
  const comment = await prisma.comment.findFirst({
    where: {
      id: parseInt(commentId),
      authorId: parseInt(userId)
    }
  })
  return !!comment
}

// Check if post exists (for comment creation)
export const postExists = async (postId) => {
  const post = await prisma.post.findUnique({
    where: { id: parseInt(postId) }
  })
  return !!post
} 