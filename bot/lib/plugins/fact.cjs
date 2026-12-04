module.exports = {
  name: "fact",
  description: "Send a random fact",

  execute: async (sock, sender, args, message) => {
    const facts = [
      "Honey never spoils when stored properly. 🍯",
      "Octopuses have three hearts. 🐙",
      "A day on Venus is longer than its year. 🪐",
      "Bananas are berries, but strawberries aren't botanically berries. 🍌",
      "The Eiffel Tower can grow slightly taller in hot weather. 🗼",
      "Sharks existed before trees. 🦈",
      "Your brain uses a lot of energy even when resting. 🧠",
      "Some turtles can breathe through specialized tissues near their rear end. 🐢",
      "The Moon is slowly moving away from Earth. 🌙",
      "Wombats produce cube-shaped poop. 🐾",
    ];

    const fact = facts[Math.floor(Math.random() * facts.length)];

    await sock.sendMessage(sender, {
      text: `🧠 *DID YOU KNOW?*\n\n${fact}\n\n— Android Kunjappan`,
    });
  },
};
