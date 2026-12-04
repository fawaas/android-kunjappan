module.exports = {
  name: "menu",
  command: "menu",
  aliases: ["help", "commands"],

  async execute(sock, sender, args, message, plugins) {
    try {
      const categories = [
        {
          title: "🤖 AI & INTELLIGENCE",
          test: /ai|ask|chat|gpt|gemini|claude|llama|copilot|bot|brain|prompt|generate/,
        },
        {
          title: "🎵 MUSIC & AUDIO",
          test: /song|music|play|audio|mp3|voice|tts|speak|lyrics|sound|radio/,
        },
        {
          title: "🎬 VIDEO & DOWNLOADS",
          test: /video|yt|youtube|download|dl|reel|insta|tiktok|facebook|media/,
        },
        {
          title: "📸 SOCIAL & PINTEREST",
          test: /instagram|insta|pinterest|pin|profile|caption|hashtag|social|tweet|twitter/,
        },
        {
          title: "🖼️ IMAGES & STICKERS",
          test: /image|img|photo|pic|sticker|meme|wallpaper|logo|qr|screenshot|ascii/,
        },
        {
          title: "🛠️ TOOLS & UTILITIES",
          test: /weather|time|date|calc|math|convert|translate|shorten|speed|timer|stopwatch|unit|currency|search|find|wiki|google|browser|ip|device|battery/,
        },
        {
          title: "👥 GROUP MANAGEMENT",
          test: /group|tag|kick|ban|promote|demote|mute|unmute|warn|warning|delete|del|remove|add|invite|welcome|goodbye|antilink|antispam|admin|member/,
        },
        {
          title: "🎮 FUN & GAMES",
          test: /game|playgame|quiz|trivia|truth|dare|joke|fun|fact|quote|ship|slap|hug|kiss|tictactoe|tod|random|dice|flip|coin/,
        },
        {
          title: "📚 INFORMATION & KNOWLEDGE",
          test: /wiki|define|meaning|dictionary|news|fact|country|movie|anime|book|search|whois|userinfo|weather/,
        },
        {
          title: "⚙️ SETTINGS & CONFIGURATION",
          test: /setting|config|prefix|set|reset|language|lang|theme|mode|privacy|profile|rules|support/,
        },
        {
          title: "👑 OWNER & BOT CONTROL",
          test: /owner|bot|restart|shutdown|start|stop|broadcast|eval|exec|shell|terminal|update|reload|plugin|block|unblock|backup|status|uptime|version|ping|alive/,
        },
      ];

      const allCommands = [...plugins.entries()]
        .map(([key, plugin]) => ({
          command: String(plugin.command || key).toLowerCase(),
          aliases: Array.isArray(plugin.aliases) ? plugin.aliases : [],
        }))
        .filter((item) => item.command)
        .sort((a, b) => a.command.localeCompare(b.command));

      const uniqueCommands = [
        ...new Map(allCommands.map((item) => [item.command, item])).values(),
      ];

      const grouped = new Map(
        categories.map((category) => [category.title, []]),
      );

      grouped.set("🧩 GENERAL & EXTRA TOOLS", []);

      for (const item of uniqueCommands) {
        const searchable = [item.command, ...item.aliases]
          .join(" ")
          .toLowerCase();

        const category = categories.find((group) =>
          group.test.test(searchable),
        );

        if (category) {
          grouped.get(category.title).push(item);
        } else {
          grouped.get("🧩 GENERAL & EXTRA TOOLS").push(item);
        }
      }

      let output =
        "⚡ *ANDROID KUNJAPPAN*\n" +
        "_The Plot Twist in Your WhatsApp._\n\n" +
        "╭━━━〔 ✨ COMMAND CENTER 〕━━━╮\n" +
        `┃ 📦 Total: ${uniqueCommands.length} commands\n` +
        `┃ 📂 Categories: ${categories.length + 1}\n` +
        "╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n";

      for (const [title, commands] of grouped) {
        if (!commands.length) continue;

        output += `*${title}*\n`;

        for (const item of commands) {
          output += `┃  • .${item.command}\n`;
        }

        output += "\n";
      }

      output +=
        "━━━━━━━━━━━━━━━━━━━━\n" +
        "💡 *HOW TO USE*\n" +
        "Type `.` before a command.\n" +
        "Example: `.ping`\n\n" +
        "⚡ _Powered by Android Kunjappan_";

      await sock.sendMessage(sender, {
        text: output,
      });
    } catch (error) {
      console.error("Menu error:", error);

      await sock.sendMessage(sender, {
        text: "❌ Unable to load the command menu.",
      });
    }
  },
};
