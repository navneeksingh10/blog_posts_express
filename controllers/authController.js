import bcrypt from 'bcrypt'
import { generateToken } from '../utils/jwt.js'
import * as User from '../models/User.js'


// Create new user
export const createUser = async (req, res) => {
    try {
      const { name, email, password, role } = req.body
      
      if (!name || !email || !password || !role) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required'
        })
      }
      
      // Check if email already exists
      const emailExists = await User.emailExists(email)
      if (emailExists) {
        return res.status(409).json({
          success: false,
          message: 'Email already exists'
        })
      }
      
      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10)
      
      const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        role
      })
      
      // Don't return password in response
      const { password: _, ...userWithoutPassword } = newUser
      const token = generateToken(userWithoutPassword.id, userWithoutPassword.role)
      
      res.status(201).json({
        success: true,
        data: userWithoutPassword,
        token,
        message: 'User created successfully'
      })
    } catch (error) {
      console.error('Error creating user:', error)
      res.status(500).json({
        success: false,
        message: 'Failed to create user'
      })
    }
  }
  
  // Login user
  export const loginUser = async (req, res) => {
    try {
      const { email, password } = req.body
  
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        })
      }
  
      const user = await User.findByEmail(email)
  
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        })
      }
  
      const isPasswordValid = await bcrypt.compare(password, user.password)
  
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        })
      }
  
      const token = generateToken(user.id, user.role)
  
      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          },
          token
        }
      })
    } catch (error) {
      console.error('Error logging in:', error)
      res.status(500).json({
        success: false,
        message: 'Failed to login'
      })
    }
  }