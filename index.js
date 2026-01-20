const { Client } = require('whatsapp-web.js')
const qrcode = require('qrcode-terminal')
require('dotenv').config()

const client = new Client()
const webhookURL = process.env.DISCORD_WEBHOOK
const userID = process.env.DISCORD_ID

client.on('qr', qr => {
    qrcode.generate(qr, {small: true})
    console.log('WhatsApp -> Settings -> Linked Devices -> Link a Device')
})

client.on('ready', () => {
    console.log('WhatsApp client is ready!')
})

client.on('message', async msg => {
    try {
        const contact = await msg.getContact()
        const chat = await msg.getChat()
        const contactName = contact.name || contact.pushname || contact.number

        const payload = {
            content: userID ? `<@${userID}>` : '',
            embeds: [{
                title: contactName + (chat.isGroup ? ` (${chat.name})` : ''),
                description: msg.body || '[Media or unsupported message]',
                color: 0x25D366, // whatsapp green
                timestamp: new Date().toISOString()
            }]
        }

        const response = await fetch(webhookURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        if (!response.ok) console.error('Failed to send to Discord:', response.status)
    } catch (error) {
        console.error('Error forwarding message:', error)
    }
})

client.initialize()