(() => {
  const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
  const localPreview = localHosts.has(location.hostname);
  const configured = document.querySelector('meta[name="polestar-chat-url"]').content.trim();
  let destination;
  if (localPreview) {
    destination = new URL("http://localhost:7860/");
  } else if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "https:" && !url.username && !url.password &&
          !url.search && !url.hash && !localHosts.has(url.hostname)) {
        destination = url;
      }
    } catch {
      // Keep the unavailable state when the configured URL is invalid.
    }
  }
  if (!destination) return;
  const frame = document.getElementById("chat-frame");
  const direct = document.getElementById("chat-direct");
  frame.src = destination.href;
  direct.href = destination.href;
  frame.hidden = false;
  direct.hidden = false;
  document.getElementById("chat-status").hidden = true;
})();
