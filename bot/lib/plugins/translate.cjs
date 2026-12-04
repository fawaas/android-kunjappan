module.exports = {
  name: "translate",
  description: "Translate text",

  async execute(sock, sender, args, message) {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "🌍 Usage: .translate en|ml Hello",
      });
    }

    const parts = text.split("|");
    const lang = parts[0]?.trim();
    const content = parts.slice(1).join("|").trim();

    if (!lang || !content) {
      return sock.sendMessage(sender, {
        text: "🌍 Usage: .translate ml|Hello",
      });
    }

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(content)}`;

      const response = await fetch(url);
      const data = await response.json();

      const translated = data[0].map((item) => item[0]).join("");

      await sock.sendMessage(sender, {
        text: `🌍 *TRANSLATION*

📝 Original:
${content}

✨ Translation (${lang}):
${translated}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Translation failed. Try again.",
      });
    }
  },
};
