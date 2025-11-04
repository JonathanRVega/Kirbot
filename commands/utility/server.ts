import { SlashCommandBuilder, CommandInteraction } from 'discord.js';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('server')
        .setDescription('Gives info about the server.'),
    async execute(interaction: CommandInteraction) {
        await interaction.reply(
            `${interaction?.guild?.name} has ${interaction?.guild?.memberCount} members.`,
        );
    },
};