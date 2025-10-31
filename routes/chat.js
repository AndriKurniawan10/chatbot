const express = require("express");
const router = express.Router();

let messages = [];

router.get("/", (req, res) => {
  res.render("index", { messages });
});

router.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  let botReply = "Maaf, saya belum mengerti pesan itu 😅";

  // 🔽 Tambahin logika di sini
  if (userMessage.toLowerCase().includes("halo")) {
    botReply = "Halo juga! 👋 Ada yang bisa saya bantu?";
  } else if (userMessage.toLowerCase().includes("nama kamu")) {
    botReply = "Saya ChatBot buatan Andri 🤖";
  } else if (userMessage.toLowerCase().includes("terima kasih")) {
    botReply = "Sama-sama! Senang bisa membantu 😄";
  } 
  // 🔽 Tambahan contoh baru
  else if (userMessage.toLowerCase().includes("siapa yang buat kamu")) {
    botReply = "Saya dibuat oleh Andri, mahasiswa Informatika Universitas Faletehan 💻";
  } else if (userMessage.toLowerCase().includes("selamat pagi")) {
    botReply = "Selamat pagi juga! Semoga harimu menyenangkan 🌞";
  } else if (userMessage.toLowerCase().includes("apa kabar")) {
    botReply = "Saya baik-baik aja bro! Kamu gimana? 😎";
  } else if (userMessage.toLowerCase().includes("absen")) {
    botReply = "Fitur absensi lagi dikembangin bro! 😁";
  } else if (userMessage.toLowerCase().includes("siapa kamu")) {
    botReply = "Saya asisten virtual buatan Andri, siap bantu kamu 24 jam 💪";
  } else if (userMessage.toLowerCase().includes("sampai jumpa")) {
    botReply = "Sampai jumpa bro! Semangat terus ya ✨";
  }
  // 🔼 sampai sini aja cukup

  messages.push({ sender: "user", text: userMessage });
  messages.push({ sender: "bot", text: botReply });

  res.redirect("/");
});


module.exports = router;
