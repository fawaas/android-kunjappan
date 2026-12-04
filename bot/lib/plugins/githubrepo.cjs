const axios = require("axios");

module.exports = {
  name: "githubrepo",
  description: "Search GitHub repositories",

  execute: async (sock, sender, args, message) => {
    const query = args.join(" ");

    if (!query) {
      return sock.sendMessage(sender, {
        text: "🐙 Usage: .githubrepo react",
      });
    }

    try {
      const response = await axios.get(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
        },
      );

      const repos = response.data.items.slice(0, 3);

      if (!repos.length) {
        return sock.sendMessage(sender, {
          text: "❌ No repositories found.",
        });
      }

      const text = repos
        .map(
          (repo, i) =>
            `*${i + 1}. ${repo.full_name}*\n⭐ ${repo.stargazers_count}\n📝 ${repo.description || "No description"}\n🔗 ${repo.html_url}`,
        )
        .join("\n\n");

      await sock.sendMessage(sender, {
        text: `🐙 *GITHUB SEARCH*\n\n${text}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ GitHub search failed.",
      });
    }
  },
};
