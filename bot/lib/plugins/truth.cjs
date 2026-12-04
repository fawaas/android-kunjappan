module.exports = {
  name: "truth",
  description: "Get a random truth question",

  async execute(sock, sender, args, message) {
    const questions = [
      "😳 What's your biggest secret?",
      "❤️ Who was your first crush?",
      "😂 What's the most embarrassing thing you've ever done?",
      "👀 Have you ever lied to your best friend?",
      "📱 Who was the last person you stalked on social media?",
      "🤫 What's something you've never told anyone?",
      "💘 Have you ever had a crush on someone in this group?",
      "😈 What's the biggest lie you've told?",
      "🥹 What is your biggest fear?",
      "🤔 If you could change one thing about your past, what would it be?",
    ];

    const random = questions[Math.floor(Math.random() * questions.length)];

    await sock.sendMessage(sender, {
      text: `🎯 *TRUTH*\n\n${random}`,
    });
  },
};
