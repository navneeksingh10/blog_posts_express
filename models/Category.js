import prisma from '../utils/database.js'


export const findAll = async() => {
    console.log('findAll')
    return await prisma.category.findMany(
        {
            orderBy: {
                createdAt: 'desc'
            }
        }
    )
}

export const findById = async(id) => {
    return await prisma.category.findUnique({
        where: {
            id
        }
    })
}

export const create = async(name) => {
    return await prisma.category.create({
        data: {
            name
        }
    })
}