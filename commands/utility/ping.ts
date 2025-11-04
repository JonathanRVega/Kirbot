import { SlashCommandBuilder, CommandInteraction } from 'discord.js';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Say hi to kirby!'),
    async execute(interaction: CommandInteraction) {
        await interaction.reply('Poyo!');
    },
};
