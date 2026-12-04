module.exports = {
  name: "githubuser",
  description: "Fetch GitHub user information",

  async execute(sock, sender, args, message) {
    const username = args[0];

    if (!username) {
      return sock.sendMessage(sender, {
        text: "🐙 Usage: .githubuser username",
      });
    }

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`,
      );

      if (!response.ok) {
        return sock.sendMessage(sender, {
          text: "❌ GitHub user not found.",
        });
      }

      const user = await response.json();

      const text = `
🐙 *GITHUB PROFILE*

👤 *Username:* ${user.login}
📝 *Name:* ${user.name || "Not available"}
📦 *Repositories:* ${user.public_repos}
👥 *Followers:* ${user.followers}
👣 *Following:* ${user.following}
🏢 *Company:* ${user.company || "Not available"}
📍 *Location:* ${user.location || "Not available"}
🔗 *Profile:* ${user.html_url}
`;

      await sock.sendMessage(sender, { text });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to fetch GitHub profile.",
      });
    }
  },
};
