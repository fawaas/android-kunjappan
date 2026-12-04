module.exports = {
  name: "ship",
  description: "Ship two people",

  async execute(sock, sender, args, message) {
    const members = args.join(" ").split(" & ");

    if (members.length < 2) {
      return sock.sendMessage(sender, {
        text: "💘 Usage: .ship Name1 & Name2",
      });
    }

    const name1 = members[0].trim();
    const name2 = members[1].trim();

    const percentage = Math.floor(Math.random() * 101);

    let messageText = "";

    if (percentage >= 80) {
      messageText = "💍 Perfect match!";
    } else if (percentage >= 50) {
      messageText = "💕 There's definitely something!";
    } else if (percentage >= 25) {
      messageText = "😏 Maybe give it a chance!";
    } else {
      messageText = "😂 Just friends vibes!";
    }

    await sock.sendMessage(sender, {
      text: `💘 *SHIP METER*

👤 ${name1}
❤️
👤 ${name2}

📊 Compatibility: *${percentage}%*

${messageText}`,
    });
  },
};
