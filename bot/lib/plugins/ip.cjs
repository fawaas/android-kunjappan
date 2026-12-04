module.exports = {
  name: "ip",
  description: "Lookup IP address information",

  async execute(sock, sender, args, message) {
    const ip = args[0];

    if (!ip) {
      return sock.sendMessage(sender, {
        text: "🌐 Usage: .ip 8.8.8.8",
      });
    }

    try {
      const response = await fetch(
        `https://ipwho.is/${encodeURIComponent(ip)}`,
      );

      const data = await response.json();

      if (!data.success) {
        return sock.sendMessage(sender, {
          text: "❌ Invalid IP or lookup failed.",
        });
      }

      const text = `
🌐 *IP INFORMATION*

🆔 *IP:* ${data.ip}
🌍 *Country:* ${data.country || "Unknown"}
🏙️ *City:* ${data.city || "Unknown"}
📍 *Region:* ${data.region || "Unknown"}
📡 *ISP:* ${data.connection?.isp || "Unknown"}
🗺️ *Timezone:* ${data.timezone?.id || "Unknown"}
`;

      await sock.sendMessage(sender, { text });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ IP lookup failed.",
      });
    }
  },
};
