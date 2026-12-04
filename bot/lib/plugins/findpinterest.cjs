const MAX_RESULTS = 3;

async function searchImages(query) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: "30",
    prop: "imageinfo",
    iiprop: "url|mime",
    iiurlwidth: "900",
    format: "json",
  });

  const response = await fetch(
    `https://commons.wikimedia.org/w/api.php?${params}`,
    {
      signal: AbortSignal.timeout(30000),
      headers: {
        "User-Agent": "AndroidKunjappan/1.0",
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Image search HTTP ${response.status}`);
  }

  const data = await response.json();
  const pages = Object.values(data.query?.pages || {});

  return pages
    .map((page) => ({
      title: page.title,
      url: page.imageinfo?.[0]?.thumburl,
      mime: page.imageinfo?.[0]?.mime,
    }))
    .filter(
      (item) =>
        item.url &&
        ["image/jpeg", "image/png", "image/webp"].includes(item.mime),
    );
}

async function downloadImage(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(30000),
    headers: {
      "User-Agent": "AndroidKunjappan/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(`Image download HTTP ${response.status}`);
  }

  const mime = response.headers.get("content-type") || "";

  if (!mime.startsWith("image/")) {
    throw new Error("Invalid image response");
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  if (!buffer.length) {
    throw new Error("Empty image");
  }

  // Skip images larger than 8 MB
  if (buffer.length > 8 * 1024 * 1024) {
    throw new Error("Image too large");
  }

  return buffer;
}

module.exports = {
  name: "findpinterest",
  command: "findpinterest",
  aliases: ["findpin", "findimage"],

  async execute(sock, sender, args) {
    const query = Array.isArray(args)
      ? args.join(" ").trim()
      : String(args || "").trim();

    if (!query) {
      return sock.sendMessage(sender, {
        text:
          "🔎 *IMAGE FINDER*\n\n" +
          "Usage: .findpinterest luxury cars\n\n" +
          "Finds up to 3 images matching your keyword.",
      });
    }

    await sock.sendMessage(sender, {
      text: `🔎 Searching images for "${query}"...\n\n` + "Finding 3 images.",
    });

    try {
      const results = await searchImages(query);

      console.log("Image search results:", results.length);

      if (!results.length) {
        return sock.sendMessage(sender, {
          text: "❌ No matching images found. Try another keyword.",
        });
      }

      // Shuffle results for variety
      const shuffled = [...results].sort(() => Math.random() - 0.5);

      let sent = 0;

      for (const item of shuffled) {
        if (sent >= MAX_RESULTS) break;

        try {
          const buffer = await downloadImage(item.url);

          await sock.sendMessage(sender, {
            image: buffer,
            caption:
              `🖼️ Image ${sent + 1}\n\n` +
              `${item.title}\n\n` +
              "Source: Wikimedia Commons",
          });

          sent++;
        } catch (error) {
          console.log("Image download failed:", item.title, error.message);
        }
      }

      await sock.sendMessage(sender, {
        text: sent
          ? `✅ Successfully sent ${sent} image(s)!`
          : "❌ Images were found, but none could be downloaded.",
      });
    } catch (error) {
      console.error("IMAGE FINDER ERROR:", error);

      await sock.sendMessage(sender, {
        text: "❌ Image search failed.\n\n" + `Reason: ${error.message}`,
      });
    }
  },
};
