const axios = require("axios");

module.exports = {
  name: "yt",
  description: "Search YouTube videos",

  async execute(sock, sender, args) {
    const query = Array.isArray(args)
      ? args.join(" ").trim()
      : String(args || "").trim();

    if (!query) {
      return sock.sendMessage(sender, {
        text: "🔎 Usage: .yt song name",
      });
    }

    try {
      const { execFile } = require("child_process");
      const { promisify } = require("util");
      const exec = promisify(execFile);

      const { stdout } = await exec(
        "yt-dlp",
        [
          `ytsearch5:${query}`,
          "--flat-playlist",
          "--dump-single-json",
          "--no-warnings",
        ],
        { timeout: 30000, maxBuffer: 5 * 1024 * 1024 },
      );

      const data = JSON.parse(stdout);
      const videos = data.entries || [];

      if (!videos.length) {
        return sock.sendMessage(sender, {
          text: "❌ No videos found.",
        });
      }

      const results = videos.map(
        (video, i) =>
          `${i + 1}. *${video.title}*\n👤 ${video.uploader || "Unknown"}\n⏱️ ${video.duration || "Unknown"}\n🔗 https://www.youtube.com/watch?v=${video.id}`,
      );

      await sock.sendMessage(sender, {
        text: `╭━━〔 🎬 YOUTUBE SEARCH 〕━━╮\n\n${results.join("\n\n")}\n\nUse .ytmp3 or .ytmp4 with a video URL.\n╰━━━━━━━━━━━━━━━━━━╯`,
      });
    } catch (error) {
      console.error("YT SEARCH ERROR:", error);
      await sock.sendMessage(sender, {
        text: "❌ YouTube search failed. Try again.",
      });
    }
  },
};
