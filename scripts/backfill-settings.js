const { prisma } = require('../prisma/prisma-client')

async function main() {
    console.log('Starting backfill...')

    const users = await prisma.user.findMany({
        include: {
            settings: true
        }
    })

    const usersWithoutSettings = users.filter(u => !u.settings)

    console.log(`Found ${usersWithoutSettings.length} users without settings`)

    for (const user of usersWithoutSettings) {
        await prisma.userSettings.create({
            data: {
                userId: user.id
            }
        })
    }

    console.log('Backfill complete!')
}

main()
    .catch(err => {
        console.error(err)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })