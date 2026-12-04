module.exports = {
  name: "currency",
  description: "Convert currencies",

  async execute(sock, sender, args, message) {
    const amount = Number(args[0]);
    const from = (args[1] || "").toUpperCase();
    const to = (args[2] || "").toUpperCase();

    if (!amount || !from || !to || amount <= 0) {
      return sock.sendMessage(sender, {
        text: "💱 Usage: .currency 100 USD INR",
      });
    }

    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);

      const data = await response.json();

      if (data.result !== "success" || !data.rates[to]) {
        return sock.sendMessage(sender, {
          text: "❌ Invalid currency code.",
        });
      }

      const converted = amount * data.rates[to];

      await sock.sendMessage(sender, {
        text: `💱 *CURRENCY CONVERTER*

💰 ${amount} ${from}
➡️ ${converted.toFixed(2)} ${to}

📊 Rate: 1 ${from} = ${data.rates[to]} ${to}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to fetch exchange rates right now.",
      });
    }
  },
};
