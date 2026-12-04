const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const exec = promisify(execFile);

module.exports = {
  name: "instareel",
  description: "Download publicly accessible Instagram Reels",

  async execute(sock, sender, args) {
    const url = Array.isArray(args) ? args[0] : String(args || "").trim();

    if (
      !url ||
      !/^https?:\/\/(www\.)?instagram\.com\/(reel|reels)\//i.test(url)
    ) {
      return sock.sendMessage(sender, {
        text: "🎬 Usage: .instareel Instagram_Reel_URL",
      });
    }

    const folder = fs.mkdtempSync(path.join(os.tmpdir(), "kunjappan-"));
    const output = path.join(folder, "reel.%(ext)s");

    try {
      await sock.sendMessage(sender, {
        text: "🎬 Downloading your Reel...",
      });

      await exec("yt-dlp", ["--no-playlist", "-f", "best", "-o", output, url], {
        timeout: 180000,
      });

      const file = fs
        .readdirSync(folder)
        .find((f) => /\.(mp4|webm|mkv)$/i.test(f));

      if (!file) throw new Error("Video not found");

      const filePath = path.join(folder, file);
      const stat = fs.statSync(filePath);

      if (stat.size > 64 * 1024 * 1024) {
        throw new Error("Video exceeds WhatsApp size limit");
      }

      await sock.sendMessage(sender, {
        video: fs.readFileSync(filePath),
        mimetype: "video/mp4",
        fileName: "Kunjappan-Reel.mp4",
      });
    } catch (error) {
      console.error("INSTAREEL ERROR:", error);
      await sock.sendMessage(sender, {
        text: "❌ Could not download this Reel. It may be private or restricted.",
      });
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  },
};
