(function () {
  "use strict";

  const MAX_HISTORY = 10;

  const toggle = document.getElementById("helpbotToggle");
  const panel = document.getElementById("helpbotPanel");
  const closeBtn = document.getElementById("helpbotClose");
  const form = document.getElementById("helpbotForm");
  const input = document.getElementById("helpbotInput");
  const sendBtn = document.getElementById("helpbotSend");
  const log = document.getElementById("helpbotLog");
  const hint = document.getElementById("helpbotHint");

  if (!toggle || !panel || !form || !input || !log) return;

  const history = [];
  let signedIn = false;
  let greeted = false;

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!greeted) {
        addBubble(
          "assistant",
          "Hi! I'm your Mobile Pet help bot. Ask me about pets, coins, feeding, or how to save your game."
        );
        greeted = true;
      }
      updateLockState();
      if (signedIn) setTimeout(() => input.focus(), 30);
    }
  }

  function addBubble(role, text) {
    const bubble = document.createElement("div");
    bubble.className = "helpbot-msg helpbot-msg-" + role;
    bubble.textContent = text;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  function updateLockState() {
    const authUser =
      window.MobilePetAuth && window.MobilePetAuth.getUser
        ? window.MobilePetAuth.getUser()
        : null;
    signedIn = !!authUser;
    input.disabled = !signedIn;
    sendBtn.disabled = !signedIn;
    if (signedIn) {
      hint.textContent = "";
      hint.hidden = true;
    } else {
      hint.textContent = "Sign in to use the help bot.";
      hint.hidden = false;
    }
  }

  window.addEventListener("mobilepet:auth", updateLockState);

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  closeBtn.addEventListener("click", () => setOpen(false));

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const text = input.value.trim();
    if (!text || !signedIn) return;

    addBubble("user", text);
    history.push({ role: "user", content: text });
    if (history.length > MAX_HISTORY) history.splice(0, history.length - MAX_HISTORY);

    input.value = "";
    input.disabled = true;
    sendBtn.disabled = true;
    const thinking = addBubble("assistant", "…");

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: history.slice(0, -1) })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        thinking.textContent = data.error || "Chat failed.";
        thinking.classList.add("helpbot-msg-error");
      } else {
        thinking.textContent = data.reply || "(no response)";
        history.push({ role: "assistant", content: data.reply || "" });
      }
    } catch (_err) {
      thinking.textContent = "Network error. Try again.";
      thinking.classList.add("helpbot-msg-error");
    } finally {
      input.disabled = !signedIn;
      sendBtn.disabled = !signedIn;
      if (signedIn) input.focus();
    }
  });

  updateLockState();
})();
