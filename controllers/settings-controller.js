const { prisma } = require('../prisma/prisma-client')

const allowedFields = [
    'theme', 'language', 'isPrivate'
]

const SettingsController = {
    getUserSettings: async (req, res) => {
        try {
            const userId = req.user.userId
            const settings = prisma.userSettings.findUnique({ where: { userId } })

            if (!settings) {
                return res.status(404).jsons({ error: "Settings not found" })
            }
            return res.json(settings)
        } catch (error) {
            console.error('Error getting settings:', error)
            return res.status(500).json({ error: 'Internal server error' })
        }
    },

    updateUserSettings: async (req, res) => {
        try {
            const userId = req.user.userId
            const updates = {}

            for (const key of allowedFields) {
                if (req.body[key] !== undefined) {
                    updates[key] = req.body[key]
                }
            }

            if (Object.keys(updates).length === 0) {
                return res.status(400).json({ error: "No valid fields to update" })
            }

            const updatedSettings = await prisma.userSettings.update({
                where: { userId },
                data: updates
            })
            return res.json(updatedSettings)
        } catch (error) {
            console.error('Error getting settings:', error)
            return res.status(500).json({ error: 'Internal server error' })
        }
    }
}
module.exports = SettingsController