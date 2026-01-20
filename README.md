# WhatsApp -> Discord

A simple script that forwards incoming WhatsApp messages to a Discord webhook.

## Prerequisites

- Node.js (v18 or higher recommended for built-in fetch support)
- A Discord webhook URL
- WhatsApp account

## Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and configure:
```bash
copy .env.example .env
```

4. Edit `.env` with your values:
```env
DISCORD_WEBHOOK=...
DISCORD_ID=...  # Optional (for pings)
```

## Usage

1. Start the script:
```bash
node index.js
```

2. Scan the QR code with WhatsApp:
   - Open WhatsApp on your phone
   - Go to Settings -> Linked Devices
   - Tap "Link a Device"
   - Scan the QR code from your terminal

3. Once connected, all incoming messages will be forwarded to your webhook

## Notes

- Keep the terminal running to maintain the connection
- QR code needs to be rescanned if the session expires