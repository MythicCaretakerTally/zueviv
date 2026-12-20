// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
require("dotenv").config();

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

module.exports = groq;