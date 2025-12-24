document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("userInput");
  const button = document.getElementById("analyzeBtn");
  const loading = document.getElementById("loading");
  const result = document.getElementById("result");
  const analysisText = document.getElementById("analysisText");
  const confidenceBar = document.getElementById("confidenceBar");
  const confidenceText = document.getElementById("confidenceText");

  const emojiPacks = {
    dramatic: ["🎭", "🌧️", "💔", "🎬", "🕯️"],
    corporate: ["💼", "📊", "📈", "📅", "🧾"],
    therapist: ["🛋️", "🧠", "💬", "🫶", "🌱"],
    toxic: ["😈", "👀", "💅", "🔥", "😏"],
    chaos: ["🌀", "🤡", "💥", "🫠", "🚨"]
  };

  function getTone() {
    return document.querySelector('input[name="tone"]:checked')?.value || "dramatic";
  }

  function showLoading() {
    result.classList.add("hidden");
    loading.classList.remove("hidden");
  }

  function showResult() {
    loading.classList.add("hidden");
    result.classList.remove("hidden");
  }

  button.addEventListener("click", () => {
    const message = input.value.trim();
    if (!message) {
      alert("Type something tiny so the AI can panic properly.");
      return;
    }

    showLoading();
    const tone = getTone();

    setTimeout(() => {
      const response = generateLocalOverthoughtAnalysis(message, tone);
      renderResponse(response);
    }, 700);
  });

  function renderResponse({ text, confidence }) {
    analysisText.innerHTML = text;

    let current = 0;
    confidenceBar.style.width = "0%";

    const interval = setInterval(() => {
      current++;
      confidenceBar.style.width = current + "%";
      confidenceText.textContent =
        `Confidence: ${current}% sure, ${100 - current}% logic. (Vibes certified)`;

      if (current >= confidence) clearInterval(interval);
    }, 15);

    showResult();
  }

  function generateLocalOverthoughtAnalysis(message, tone) {
    const word = message.toLowerCase();
    const confidence = randomInt(82, 99);
    const emojis = emojiPacks[tone] || emojiPacks.chaos;
    const emoji = emojis[randomInt(0, emojis.length - 1)];

    const openers = [
      "Without hesitation,",
      "After deep emotional damage,",
      "With full confidence and zero proof,",
      "The AI has concluded:",
      "Breaking emotional news:",
      "Emotionally speaking,"
    ];

    const hiddenMeanings = [
      "this reply was typed, deleted, retyped, and still misunderstood.",
      "someone is pretending they are okay while clearly not okay.",
      "this message will be re-read tonight at 2:37 AM.",
      "this was sent to end the conversation but accidentally started a spiral.",
      "this reply means more than the entire conversation."
    ];

    const baseEmotion = getBaseEmotion(word);
    const opener = openers[randomInt(0, openers.length - 1)];
    const hidden = hiddenMeanings[randomInt(0, hiddenMeanings.length - 1)];
    const toneBlock = getToneBlock(word, tone, emoji);

    const html = `
      ${emoji} <b>${opener}</b> "${escapeHtml(message)}" is not casual.<br><br>
      💭 <b>Emotional vibe:</b> ${baseEmotion}<br>
      🧩 <b>Hidden meaning:</b> ${hidden}<br><br>
      ${toneBlock}<br>
      ⏳ <b>Impact:</b> this message will live rent-free in someone’s mind.<br>
      📊 <b>AI Confidence:</b> <b>${confidence}%</b> (source: vibes only)
    `;

    return { text: html, confidence };
  }

  function getBaseEmotion(word) {
    if (/^ok$/i.test(word)) return "suppressed disappointment 😐";
    if (/^(k|kk)$/i.test(word)) return "emotional damage 💀";
    if (/^fine$/i.test(word)) return "fake calm with inner chaos 🙂🔪";
    if (/^sure$/i.test(word)) return "reluctant agreement 😬";
    if (/^hmm+$/i.test(word)) return "active overthinking spiral 🌀";
    if (/^lol$/i.test(word)) return "laughing through pain 😂💔";
    return "unidentified emotional disturbance 👀";
  }

  function getToneBlock(word, tone, emoji) {
    switch (tone) {
      case "corporate":
        return `${emoji} <b>Corporate analysis:</b><br>
        This message will be discussed in a meeting that solves nothing.`;

      case "therapist":
        return `${emoji} <b>Therapist analysis:</b><br>
        This is a boundary disguised as politeness. Please drink water.`;

      case "toxic":
        return `${emoji} <b>Toxic best-friend take:</b><br>
        Yeah… they care. They just don’t want you to know.`;

      default:
        return `${emoji} <b>Dramatic analysis:</b><br>
        This message deserves background rain and sad music.`;
    }
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, m =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])
    );
  }
});
