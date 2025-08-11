import prisma from './utils/database.js'

const samplePosts = [
    {
        title: "Getting Started with Node.js",
        content: "Node.js is a powerful JavaScript runtime that allows you to build scalable server-side applications. In this post, we'll explore the basics of Node.js and how to get started with your first application.",
        category: "Programming",
        coverImage: "https://example.com/nodejs-logo.png"
    },
    {
        title: "Understanding Prisma ORM",
        content: "Prisma is a modern database toolkit that makes database access easy with an auto-generated query builder for TypeScript & Node.js. Learn how to use Prisma to manage your database schema and queries.",
        category: "Database",
        coverImage: "https://example.com/prisma-logo.png"
    },
    {
        title: "PostgreSQL Best Practices",
        content: "PostgreSQL is a powerful, open source object-relational database system. Discover the best practices for designing schemas, writing queries, and optimizing performance.",
        category: "Database",
        coverImage: "https://example.com/postgresql-logo.png"
    }
]

async function seed() {
    try {
        console.log('🌱 Starting database seed...')
        
        // Clear existing data
        await prisma.post.deleteMany()
        console.log('🗑️  Cleared existing posts')
        
        // Insert sample posts
        for (const post of samplePosts) {
            await prisma.post.create({
                data: post
            })
        }
        
        console.log('✅ Database seeded successfully!')
        console.log(`📝 Created ${samplePosts.length} sample posts`)
        
        // Display created posts
        const posts = await prisma.post.findMany()
        console.log('\n📋 Sample posts created:')
        posts.forEach(post => {
            console.log(`- ${post.title} (ID: ${post.id})`)
        })
        
    } catch (error) {
        console.error('❌ Error seeding database:', error)
    } finally {
        await prisma.$disconnect()
    }
}

seed() 