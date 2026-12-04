const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const exec = promisify(execFile);

// Resolve Pinterest short links and fetch the pin page.
async function getPinterestPage(url) {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(30000),
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",
    },
  });

  if (!response.ok) {
    throw new Error(`Pinterest page returned HTTP ${response.status}`);
  }

  const finalUrl = response.url;
  const hostname = new URL(finalUrl).hostname;

  if (!/(^|\.)pinterest\.com$/i.test(hostname)) {
    throw new Error("Link did not resolve to a Pinterest page");
  }

  return {
    html: await response.text(),
    url: finalUrl,
  };
}

// Extract the actual main pin image, not unrelated page images.
function findPinImage(html) {
  // 1. Main Pinterest pin image preload.
  const preloadTag = html.match(
    /<link\b(?=[^>]*\bid=["']pin-image-preload["'])[^>]*>/i,
  );

  if (preloadTag) {
    const href = preloadTag[0].match(/\bhref=["']([^"']+)["']/i);

    if (href?.[1]) {
      return href[1].replace(/&amp;/g, "&");
    }
  }

  // 2. Open Graph image metadata.
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];

  for (const tag of metaTags) {
    if (/property=["']og:image["']/i.test(tag)) {
      const content = tag.match(/\bcontent=["']([^"']+)["']/i);

      if (content?.[1]) {
        return content[1].replace(/&amp;/g, "&");
      }
    }
  }

  // 3. Structured Pinterest image metadata.
  const jsonImage = html.match(
    /"image"\s*:\s*"(https?:\\?\/\\?\/i\.pinimg\.com[^"]+)"/i,
  );

  if (jsonImage?.[1]) {
    return jsonImage[1].replace(/\\\//g, "/").replace(/&amp;/g, "&");
  }

  return null;
}

// Download an image only from Pinterest's image CDN.
async function downloadPinImage(imageUrl) {
  const parsed = new URL(imageUrl);

  if (parsed.hostname !== "i.pinimg.com") {
    throw new Error("Extracted image is not hosted on Pinterest");
  }

  const response = await fetch(imageUrl, {
    redirect: "follow",
    signal: AbortSignal.timeout(30000),
    headers: {
      "User-Agent": "Mozilla/5.0",
    },
  });

  if (!response.ok) {
    throw new Error(`Pinterest image returned HTTP ${response.status}`);
  }

  const finalUrl = new URL(response.url);

  if (finalUrl.hostname !== "i.pinimg.com") {
    throw new Error("Image redirected outside Pinterest");
  }

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.startsWith("image/")) {
    throw new Error("Pinterest did not return a valid image");
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  if (!buffer.length || buffer.length > 64 * 1024 * 1024) {
    throw new Error("Image is empty or exceeds 64 MB");
  }

  return buffer;
}

module.exports = {
  name: "pinterest",
  description: "Download Pinterest images and videos",

  async execute(sock, sender, args) {
    const url = Array.isArray(args)
      ? args[0]?.trim()
      : String(args || "")
          .trim()
          .split(/\s+/)[0];

    if (
      !url ||
      !/^https?:\/\/(?:www\.)?(?:pinterest\.com|pin\.it)\//i.test(url)
    ) {
      return sock.sendMessage(sender, {
        text: "📌 Usage: .pinterest Pinterest_URL",
      });
    }

    const folder = fs.mkdtempSync(
      path.join(os.tmpdir(), "kunjappan-pinterest-"),
    );

    try {
      await sock.sendMessage(sender, {
        text: "📌 Fetching Pinterest image or video...",
      });

      const page = await getPinterestPage(url);

      console.log("📌 Pinterest page:", page.url);

      // First attempt: video download.
      const output = path.join(folder, "media.%(ext)s");

      try {
        await exec(
          "yt-dlp",
          [
            "--no-playlist",
            "--no-warnings",
            "-f",
            "best",
            "-o",
            output,
            page.url,
          ],
          {
            timeout: 120000,
            maxBuffer: 10 * 1024 * 1024,
          },
        );

        const video = fs
          .readdirSync(folder)
          .find((file) => /\.(mp4|webm|mkv)$/i.test(file));

        if (video) {
          const videoPath = path.join(folder, video);
          const stat = fs.statSync(videoPath);

          if (stat.size > 64 * 1024 * 1024) {
            throw new Error("Video exceeds 64 MB");
          }

          const mime = video.endsWith(".webm")
            ? "video/webm"
            : video.endsWith(".mkv")
              ? "video/x-matroska"
              : "video/mp4";

          await sock.sendMessage(sender, {
            video: fs.readFileSync(videoPath),
            mimetype: mime,
            fileName: `Kunjappan-Pinterest${path.extname(video)}`,
            caption: "📌 Pinterest Video\n⚡ Android Kunjappan",
          });

          console.log("✅ Pinterest video sent");
          return;
        }
      } catch (error) {
        console.log("Video extraction unavailable:", error.message);
      }

      // Second attempt: extract the actual pin image.
      const imageUrl = findPinImage(page.html);

      console.log("📌 ACTUAL PIN IMAGE:", imageUrl);

      if (!imageUrl) {
        throw new Error("Could not find the actual pin image");
      }

      const imageBuffer = await downloadPinImage(imageUrl);

      await sock.sendMessage(sender, {
        image: imageBuffer,
        caption: "📌 Pinterest Image\n⚡ Android Kunjappan",
      });

      console.log("✅ Pinterest image sent");
    } catch (error) {
      console.error("PINTEREST ERROR:", error);

      await sock.sendMessage(sender, {
        text: `❌ Pinterest download failed.\n\nReason: ${error.message}`,
      });
    } finally {
      fs.rmSync(folder, {
        recursive: true,
        force: true,
      });
    }
  },
};
