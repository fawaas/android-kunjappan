const axios = require("axios");

module.exports = {
  name: "weather",
  description: "Get weather information",

  async execute(sock, sender, args, message) {
    const city = Array.isArray(args)
      ? args.join(" ").trim()
      : String(args || "").trim();

    if (!city) {
      return sock.sendMessage(sender, {
        text: "🌦️ Usage: .weather Kochi",
      });
    }

    try {
      const response = await axios.get(
        `https://wttr.in/${encodeURIComponent(city)}?format=j1`,
        {
          timeout: 20000,
          headers: {
            "User-Agent": "curl/8.0",
            Accept: "application/json",
          },
        },
      );

      const data = response.data;

      if (!data.current_condition?.[0]) {
        throw new Error("Weather data missing");
      }

      const current = data.current_condition[0];
      const area = data.nearest_area?.[0];

      const cityName = area?.area?.[0]?.value || city;
      const country = area?.country?.[0]?.value || "";

      const report = `╭━━━〔 🌦️ WEATHER REPORT 〕━━━╮

📍 *Location:* ${cityName}, ${country}

🌡️ *Temperature:* ${current.temp_C}°C
🤗 *Feels Like:* ${current.FeelsLikeC}°C
☁️ *Condition:* ${current.weatherDesc?.[0]?.value || "Unknown"}
💧 *Humidity:* ${current.humidity}%
🌬️ *Wind:* ${current.windspeedKmph} km/h

╰━━━━━━━━━━━━━━━━━━━━━━╯
🤖 Android Kunjappan`;

      await sock.sendMessage(sender, {
        text: report,
      });
    } catch (error) {
      console.error("WEATHER ERROR:", error.response?.status, error.message);
      console.error("WEATHER RESPONSE:", error.response?.data);

      await sock.sendMessage(sender, {
        text: "❌ Weather service error. Please try again.",
      });
    }
  },
};
