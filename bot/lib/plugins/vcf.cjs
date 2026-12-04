module.exports = {
  name: "vcf",
  description: "Create a contact card",

  execute: async (sock, sender, args, message) => {
    const number = args[0];
    const name = args.slice(1).join(" ");

    if (!number || !name) {
      return sock.sendMessage(sender, {
        text: "📇 Usage: .vcf 919876543210 John",
      });
    }

    const cleanNumber = number.replace(/[^0-9]/g, "");

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL;TYPE=CELL:${cleanNumber}
END:VCARD`;

    await sock.sendMessage(sender, {
      contacts: {
        displayName: name,
        contacts: [{ vcard }],
      },
    });
  },
};
