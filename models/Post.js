import prisma from '../utils/database.js'

// Get all posts
export const findAll = async () => {
  return await prisma.post.findMany({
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
      }
    }
  })
}

// Get post by ID
export const findById = async (id) => {
  return await prisma.post.findUnique({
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
      }
    }
  })
}

// Get posts by user ID
export const findByUserId = async (userId) => {
  return await prisma.post.findMany({
    where: {
      authorId: parseInt(userId)
    },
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
      }
    }
  })
}

// Get post by ID and user ID (to ensure user owns the post)
export const findByIdAndUserId = async (postId, userId) => {
  return await prisma.post.findFirst({
    where: {
      id: parseInt(postId),
      authorId: parseInt(userId)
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

// Create new post
export const create = async (postData, authorId) => {
  return await prisma.post.create({
    data: {
      title: postData.title,
      content: postData.content,
      coverImage: postData.coverImage || '',
      categoryId: postData.categoryId || null,
      authorId: parseInt(authorId)
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      category: true
    }
  })
}

// Update post
export const update = async (id, updateData) => {
  return await prisma.post.update({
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
      category: true
    }
  })
}

// Delete post
export const deleteById = async (id) => {
  return await prisma.post.delete({
    where: { id: parseInt(id) }
  })
}

// Check if post exists
export const exists = async (id) => {
  const post = await prisma.post.findUnique({
    where: { id: parseInt(id) }
  })
  return !!post
}

// Check if post belongs to user
export const belongsToUser = async (postId, userId) => {
  const post = await prisma.post.findFirst({
    where: {
      id: parseInt(postId),
      authorId: parseInt(userId)
    }
  })
  return !!post
} 