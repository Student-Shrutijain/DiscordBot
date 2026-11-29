# DiscordBot

A simple Discord bot built with Node.js and `discord.js`.

## Features

- Replies with `Hello! I am a bot` to messages that are not from bots.
- Responds to messages beginning with `create` by echoing a generated-short-ID placeholder message.
- Replies with `Pong!` to Discord interactions.
- Includes a template for registering a `/create` application command.

## Prerequisites

- Node.js 16.11.0 or newer
- A Discord application and bot in the [Discord Developer Portal](https://discord.com/developers/applications)
- The bot invited to a server with permission to view channels and read/send messages

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file or provide the bot token in your shell environment:

```env
DISCORD_TOKEN=your_bot_token
```

Start the bot:

```bash
npm start
```

The bot connects using the `DISCORD_TOKEN` environment variable and exits with an error if the variable is missing.

## Discord Intents

The bot enables:

- `Guilds`
- `GuildMessages`
- `MessageContent`

Enable the **Message Content Intent** for the bot in the Discord Developer Portal. Then invite the bot with permission to view channels and read/send messages.

## Usage

Send any regular message in a guild where the bot can read channel messages:

- Most messages receive: `Hello! I am a bot`
- A message such as `create https://example.com` receives: `Generating short id for:  https://example.com`

Slash interactions currently receive `Pong!`.

## Registering Slash Commands

`command.js` contains a template for registering the `/create` command globally. Before running it, replace:

- `setToken('token')` with a valid bot token
- `CLIENT_ID` with the Discord application's client ID

```bash
node command.js
```

The current interaction handler is a placeholder and does not yet implement short-link creation.

## Project Structure

```text
DiscordBot/
├── index.js       # Bot login and message/interaction handlers
├── command.js     # Slash-command registration template
├── package.json   # Dependencies and start script
└── package-lock.json
```

## Security

Never commit a Discord bot token or add it to source control. This project includes `.env` in `.gitignore`.

## License

ISC
