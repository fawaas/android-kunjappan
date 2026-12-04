module.exports = {
  name: "flip",
  description: "Flip text upside down",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "Usage: .flip Hello World",
      });
    }

    const map = {
      a: "ɐ",
      b: "q",
      c: "ɔ",
      d: "p",
      e: "ǝ",
      f: "ɟ",
      g: "ƃ",
      h: "ɥ",
      i: "ᴉ",
      j: "ɾ",
      k: "ʞ",
      l: "l",
      m: "ɯ",
      n: "u",
      o: "o",
      p: "d",
      q: "b",
      r: "ɹ",
      s: "s",
      t: "ʇ",
      u: "n",
      v: "ʌ",
      w: "ʍ",
      x: "x",
      y: "ʎ",
      z: "z",
      0: "0",
      1: "Ɩ",
      2: "ᄅ",
      3: "Ɛ",
      4: "ㄣ",
      5: "ϛ",
      6: "9",
      7: "ㄥ",
      8: "8",
      9: "6",
      ".": "˙",
      ",": "'",
      "?": "¿",
      "!": "¡",
      "'": ",",
      '"': '"',
      "(": ")",
      ")": "(",
      "[": "]",
      "]": "[",
      "{": "}",
      "}": "{",
      "<": ">",
      ">": "<",
      "&": "⅋",
      _: "‾",
    };

    const flipped = text
      .split("")
      .reverse()
      .map((char) => map[char.toLowerCase()] || char)
      .join("");

    await sock.sendMessage(sender, {
      text: flipped,
    });
  },
};
