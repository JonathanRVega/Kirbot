import { CommandInteraction, SlashCommandBuilder, GuildMember } from 'discord.js';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('user')
        .setDescription('Gives info about the user.'),
    async execute(interaction: CommandInteraction) {
        const member = interaction.member as GuildMember;
        await interaction.reply(
            `${interaction.user.username} joined on ${member.joinedAt}.`,
        );
    },
};