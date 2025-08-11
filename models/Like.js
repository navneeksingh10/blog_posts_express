import prisma from '../utils/database.js'

export const findByUserIdAndPostId = async(userId, postId) => {
    return await prisma.likedPost.findUnique({
        where: {
            userId_postId: {
                userId,
                postId: parseInt(postId)
            }
        }
    })
}

export const deleteLike = async(userId, postId) => {
    return await prisma.likedPost.delete({
        where: {
            userId_postId: {
                userId,
                postId: parseInt(postId)
            }
        }
    })
}

export const createLike = async(userId, postId) => {
    return await prisma.likedPost.create({
        data: {
            userId,
            postId: parseInt(postId)
        }
    })
}

export const findByUserId = async(userId) => {
    return await prisma.likedPost.findMany({
        where: {
            userId: userId
        },
        include: {
            post: true
        }
    })
}