const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const exec = promisify(execFile);

module.exports = {
  name: "instapost",
  description: "Download authorized Instagram post media",

  async execute(sock, sender, args) {
    const url = Array.isArray(args) ? args[0] : String(args || "").trim();

    if (
      !url ||
      !/^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv)\//i.test(url)
    ) {
      return sock.sendMessage(sender, {
        text: "📸 Usage: .instapost Instagram_Post_URL",
      });
    }

    const folder = fs.mkdtempSync(path.join(os.tmpdir(), "kunjappan-"));
    const output = path.join(folder, "post.%(ext)s");

    try {
      await sock.sendMessage(sender, {
        text: "📸 Downloading post media...",
      });

      await exec("yt-dlp", ["--no-playlist", "-f", "best", "-o", output, url], {
        timeout: 180000,
      });

      const file = fs
        .readdirSync(folder)
        .find((f) => /\.(mp4|webm|mkv|jpg|jpeg|png|webp)$/i.test(f));

      if (!file) throw new Error("Media not found");

      const filePath = path.join(folder, file);
      const stat = fs.statSync(filePath);

      if (stat.size > 64 * 1024 * 1024) {
        throw new Error("Media exceeds WhatsApp size limit");
      }

      const buffer = fs.readFileSync(filePath);

      if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
        await sock.sendMessage(sender, {
          image: buffer,
          caption: "📸 Downloaded by Android Kunjappan",
        });
      } else {
        await sock.sendMessage(sender, {
          video: buffer,
          mimetype: "video/mp4",
          fileName: "Kunjappan-Post.mp4",
        });
      }
    } catch (error) {
      console.error("INSTAPOST ERROR:", error);
      await sock.sendMessage(sender, {
        text: "❌ Could not download this post. It may be private or restricted.",
      });
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  },
};
