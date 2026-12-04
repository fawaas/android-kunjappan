module.exports = {
  name: "instahelp",
  description: "Instagram command guide",

  async execute(sock, sender) {
    const text = `
╭━━〔 📸 INSTAGRAM TOOLKIT 〕━━╮

🎬 MEDIA DOWNLOADER

.instareel <url>
Download an accessible Reel

.instapost <url>
Download accessible post media

✨ CAPTION & HASHTAGS

.instacaption
Generate an Instagram caption

.instahashtag <topic>
Generate hashtags

👤 PROFILE

.instaprofile <username>
Get a public profile link

❓ HELP

.instahelp
Show this menu

╰━━━━━━━━━━━━━━━━━━╯

⚡ Powered by ANDROID KUNJAPPAN
    `;

    await sock.sendMessage(sender, { text });
  },
};
