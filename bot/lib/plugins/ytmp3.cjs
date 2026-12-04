const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const exec = promisify(execFile);

module.exports = {
  name: "ytmp3",
  description: "Download authorized YouTube audio",

  async execute(sock, sender, args) {
    const url = Array.isArray(args) ? args[0] : String(args || "").trim();

    if (!url || !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url)) {
      return sock.sendMessage(sender, {
        text: "🎵 Usage: .ytmp3 YouTube_URL",
      });
    }

    const folder = fs.mkdtempSync(path.join(os.tmpdir(), "kunjappan-"));
    const output = path.join(folder, "audio.%(ext)s");

    try {
      await sock.sendMessage(sender, {
        text: "🎵 Preparing audio...",
      });

      await exec(
        "yt-dlp",
        [
          "--no-playlist",
          "-x",
          "--audio-format",
          "mp3",
          "--audio-quality",
          "5",
          "-o",
          output,
          url,
        ],
        { timeout: 180000 },
      );

      const files = fs.readdirSync(folder);
      const file = files.find((f) => f.endsWith(".mp3"));

      if (!file) throw new Error("MP3 file not found");

      const filePath = path.join(folder, file);
      const stat = fs.statSync(filePath);

      if (stat.size > 16 * 1024 * 1024) {
        throw new Error("Audio exceeds WhatsApp size limit");
      }

      await sock.sendMessage(sender, {
        audio: fs.readFileSync(filePath),
        mimetype: "audio/mpeg",
        fileName: "Kunjappan-Audio.mp3",
      });
    } catch (error) {
      console.error("YTMP3 ERROR:", error.message);

      await sock.sendMessage(sender, {
        text: "❌ Audio download failed. Check the URL or try again.",
      });
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  },
};
