import prisma from '../utils/database.js'
import bcrypt from 'bcrypt'

// Get all users
export const findAll = async () => {
  return await prisma.user.findMany({
    where: {
      role: {
        not: "admin"
      }
    },
    orderBy: {
      createdAt: 'desc'
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          posts: true
        }
      }
    }
  })
}

// Get user by ID
export const findById = async (id) => {
  return await prisma.user.findUnique({
    where: {
      id: parseInt(id)
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      posts: {
        orderBy: {
          createdAt: 'desc'
        }
      }
    }
  })
}

// Get user by email
export const findByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: {
      email: email
    }
  })
}

// Create new user
export const create = async (userData) => {
  return await prisma.user.create({
    data: {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role
    }
  })
}

// Update user
export const update = async (id, updateData) => {
  return await prisma.user.update({
    where: { id: parseInt(id) },
    data: {
      name: updateData.name,
      email: updateData.email,
      password: updateData.password
    }
  })
}

// Delete user
export const deleteById = async (id) => {
  return await prisma.user.delete({
    where: { id: parseInt(id) }
  })
}

// Check if user exists
export const exists = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) }
  })
  return !!user
}

// Check if email exists
export const emailExists = async (email) => {
  const user = await prisma.user.findUnique({
    where: { email: email }
  })
  return !!user
} 