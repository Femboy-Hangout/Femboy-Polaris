const { dependencies } = require('../../package.json');
const config = require("../../classes/Config.js")

module.exports = {
metadata: {
    name: "botstatus",
    description: "View some details about the bot"
},

async run(client, int, tools) {

    let rawVer = client.version.version
    let versionNumber = (typeof rawVer === "number" && rawVer == Math.round(rawVer)) ? rawVer.toFixed(1) : String(rawVer)

    let stats = await client.shard.broadcastEval(cl => ({ guilds: cl.guilds.cache.size, users: cl.users.cache.size }))
    let totalServers = stats.reduce((a, b) => a + b.guilds, 0)

    let botStatus = [
        `**Maintainer:** **[Femboy Hangout](https://discord.gg/femboyhangout)** 🌸`,
        `**Contributor:** **[Antigravity](https://antigravity.google)** ✨`,
        `**Original creator:** **[Colon](https://gdcolon.com)** 🦊⛩️`,
        `**Version:** v${versionNumber} - updated <t:${Math.round(client.version.updated / 1000)}:R>`,
        `**Shard:** ${client.shard.id}/${client.shard.count - 1}`,
        `**Uptime:** ${tools.timestamp(client.uptime)}`,
        `**Servers:** ${tools.commafy(totalServers)}${client.shard.count == 1 ? "" : ` (on shard: ${tools.commafy(client.guilds.cache.size)})`}`,
        `**Memory usage:** ${Number((process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2))} MB`
    ]

    let embed = tools.createEmbed({
        author: { name: client.user.displayName, iconURL: client.user.avatarURL() },
        color: tools.COLOR, timestamp: true, footer: "Pinging...",
        description: botStatus.join("\n")
    })

    let infoButtons = [{style: "Link", label: "Website", url: `${tools.WEBSITE}`}]
    if (config.changelogURL) infoButtons.push({style: "Link", label: "Changelog", url: config.changelogURL})
    if (config.supportURL) infoButtons.push({style: "Link", label: "Support", url: config.supportURL})

    int.reply({embeds: [embed], components: tools.row(tools.button(infoButtons)), withResponse: true}).then(res => {
        let msg = res?.resource?.message || res
        if (!msg) return
        embed.setFooter({ text: `Ping: ${tools.commafy(msg.createdTimestamp - int.createdAt)}ms`})
        return int.editReply({ embeds: [embed], components: msg.components })
    }).catch(() => {})

}}