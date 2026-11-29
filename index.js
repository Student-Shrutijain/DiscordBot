const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent,], });


client.on('messageCreate', (message)=>{
    if(message.author.bot) return;
    if(message.content.startsWith("create")){
        const url = message.content.split("create")[1];
        return message.reply({
            content: "Generating short id for: " + url,
        });
    }
    message.reply({
        content: 'Hello! I am a bot',
    });
});
client.on("interactionCreate", (interaction)=>{
    console.log(interaction);
    interaction.reply("Pong!");
});
const token = process.env.DISCORD_TOKEN;
if (!token) {
    throw new Error('DISCORD_TOKEN environment variable is required.');
}
client.login(token);