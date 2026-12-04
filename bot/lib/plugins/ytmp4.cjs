const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const exec = promisify(execFile);

module.exports = {
  name: "ytmp4",
  description: "Download authorized YouTube video",

  async execute(sock, sender, args) {
    const url = Array.isArray(args) ? args[0] : String(args || "").trim();

    if (!url || !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url)) {
      return sock.sendMessage(sender, {
        text: "🎬 Usage: .ytmp4 YouTube_URL",
      });
    }

    const folder = fs.mkdtempSync(path.join(os.tmpdir(), "kunjappan-"));
    const output = path.join(folder, "video.%(ext)s");

    try {
      await sock.sendMessage(sender, {
        text: "🎬 Preparing video...",
      });

      await exec(
        "yt-dlp",
        [
          "--no-playlist",
          "-f",
          "best[ext=mp4][height<=360]/best[height<=360]",
          "--merge-output-format",
          "mp4",
          "-o",
          output,
          url,
        ],
        { timeout: 180000 },
      );

      const file = fs.readdirSync(folder).find((f) => f.endsWith(".mp4"));

      if (!file) throw new Error("MP4 file not found");

      const filePath = path.join(folder, file);
      const stat = fs.statSync(filePath);

      if (stat.size > 64 * 1024 * 1024) {
        throw new Error("Video exceeds WhatsApp size limit");
      }

      await sock.sendMessage(sender, {
        video: fs.readFileSync(filePath),
        mimetype: "video/mp4",
        fileName: "Kunjappan-Video.mp4",
      });
    } catch (error) {
      console.error("YTMP4 ERROR:", error.message);

      await sock.sendMessage(sender, {
        text: "❌ Video download failed. Try another video.",
      });
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  },
};
