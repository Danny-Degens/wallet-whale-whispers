const wallets = [
  {
    asset: "ETH",
    action: "Added to stack",
    size: "2,480 ETH",
    flow: "Exchange outflow",
    tone: "Accumulation bias",
    freshness: "12m ago",
    narrative:
      "This wallet looks like it is quietly front-running the room. Big ETH leaving exchanges usually reads as cold-storage conviction, but the tempo says the whale still wants optionality if the market offers a cleaner entry.",
    tags: ["Cold storage vibes", "Spot conviction", "Mid-range chop"],
  },
  {
    asset: "SOL",
    action: "Trimmed exposure",
    size: "91,000 SOL",
    flow: "Bridge rotation",
    tone: "Risk-off rotation",
    freshness: "7m ago",
    narrative:
      "The smart-money read is less doom and more tactical repositioning. When a heavy wallet bridges out of a hot chain during strength, it often means the degen sprint is cooling and the operator wants cleaner beta elsewhere.",
    tags: ["Rotation", "Liquidity hunting", "Near-term caution"],
  },
  {
    asset: "ARB",
    action: "Scooped dip",
    size: "14.2M ARB",
    flow: "DEX buy pressure",
    tone: "Aggressive bid",
    freshness: "3m ago",
    narrative:
      "This is the kind of move that makes timeline traders whisper. A fresh DEX bid after a flush usually signals somebody thinks the downside is overdone and is trying to catch the reflex bounce before the crowd notices.",
    tags: ["Bottom-fishing", "Reflex bid", "Momentum bait"],
  },
  {
    asset: "DEGEN",
    action: "Distributed bags",
    size: "8.6M DEGEN",
    flow: "Wallet cluster spread",
    tone: "Narrative push",
    freshness: "21m ago",
    narrative:
      "Distribution across multiple wallets often looks less like exit liquidity and more like staging. If this cluster keeps nudging smaller wallets into the same asset, the message is simple: somebody wants the market to believe the next leg is still alive.",
    tags: ["Cluster activity", "Social bait", "Chasing fumes"],
  },
];

const tapeTemplates = [
  "Whale watching is not science, but it is usually a better lie detector than the comments section.",
  "Fresh flows are noisy, yet repeated behavior from the same pocket starts to look like intent.",
  "When a wallet moves before the feed does, the room is often still arguing with the tape.",
  "The real edge is not knowing everything; it is noticing which wallets keep showing up in the same trades.",
];

const els = {
  walletInput: document.getElementById("walletInput"),
  generateBtn: document.getElementById("generateBtn"),
  refreshBtn: document.getElementById("refreshBtn"),
  signalMode: document.getElementById("signalMode"),
  freshness: document.getElementById("freshness"),
  narrativeTone: document.getElementById("narrativeTone"),
  assetName: document.getElementById("assetName"),
  movementAction: document.getElementById("movementAction"),
  movementSize: document.getElementById("movementSize"),
  movementFlow: document.getElementById("movementFlow"),
  movementNarrative: document.getElementById("movementNarrative"),
  signalTags: document.getElementById("signalTags"),
  tape: document.getElementById("tape"),
  lastUpdated: document.getElementById("lastUpdated"),
};

function pickWallet(seed = Math.random()) {
  const index = Math.floor(seed * wallets.length) % wallets.length;
  return wallets[index];
}

function renderTape(selected) {
  const items = [selected, ...wallets.filter((wallet) => wallet !== selected)].slice(0, 4);
  els.tape.innerHTML = items
    .map(
      (item, index) => `
        <article class="tape-item">
          <div>
            <strong>${item.asset} ${index === 0 ? "lead" : "watch"}</strong>
            <span>${item.action} · ${item.size}</span>
          </div>
          <div>
            <strong>${index === 0 ? "Now" : `${index * 11}m ago`}</strong>
            <span>${item.flow}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSignal() {
  const selection = pickWallet(Math.random());
  const walletLabel = els.walletInput.value.trim() || "0xWHALE";

  els.signalMode.textContent = selection.tone;
  els.freshness.textContent = selection.freshness;
  els.narrativeTone.textContent = selection.tone;
  els.assetName.textContent = selection.asset;
  els.movementAction.textContent = selection.action;
  els.movementSize.textContent = selection.size;
  els.movementFlow.textContent = selection.flow;
  els.movementNarrative.textContent = `${selection.narrative} Wallet tag: ${walletLabel}.`;
  els.signalTags.innerHTML = selection.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  els.lastUpdated.textContent = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  renderTape(selection);
}

function rotateFeed() {
  const note = tapeTemplates[Math.floor(Math.random() * tapeTemplates.length)];
  const selection = pickWallet(Math.random());
  els.movementNarrative.textContent = `${note} Current read: ${selection.narrative}`;
  els.lastUpdated.textContent = "Refreshed just now";
}

els.generateBtn.addEventListener("click", renderSignal);
els.refreshBtn.addEventListener("click", rotateFeed);
els.walletInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    renderSignal();
  }
});

renderSignal();
