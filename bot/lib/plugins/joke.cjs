module.exports = {
  name: "joke",
  description: "Send a random joke",

  execute: async (sock, sender, args, message) => {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs. 🐛",
      "Why did the computer go to the doctor? It had a virus. 😂",
      "Why do Java developers wear glasses? Because they don't C#. 🤓",
      "I told my computer I needed a break... it said no problem, it would go to sleep. 😴",
      "Why was the JavaScript developer sad? Because he didn't know how to null his feelings. 😂",
      "Why do programmers hate nature? Too many bugs. 🐛",
      "What is a computer's favorite snack? Microchips. 🍟",
      "There are 10 kinds of people: those who understand binary and those who don't. 🤓",
    ];

    const joke = jokes[Math.floor(Math.random() * jokes.length)];

    await sock.sendMessage(sender, {
      text: `😂 *Android Kunjappan*\n\n${joke}`,
    });
  },
};
