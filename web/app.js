"use strict";

const baseGames = [
  ["Crown Table", "♛", "Cards", "#7c40ab", memory, ["♛","♜","♞","♟","♚","♝"]],
  ["Gem Shift", "💎", "Puzzle", "#326eb8", slide, "💎"],
  ["Track Signal", "🏎️", "Reflex", "#a64b41", timing, 16],
  ["Card Ladder", "♦", "Cards", "#952a66", order, ["A","2","3","4","5","6","7","8","9","10","J","Q","K"]],
  ["Neon Relay", "⚡", "Reflex", "#7846c8", timing, 12],
  ["Circuit Grid", "🔋", "Puzzle", "#23847e", lights, 5],
  ["Forest Pairs", "🍃", "Cards", "#377e53", memory, ["🍃","🍒","🍄","🌿","🌼","🌻"]],
  ["Star Sequence", "⭐", "Puzzle", "#a47930", order, ["1","2","3","4","5","6","7","8","9"]],
  ["Orbit Dock", "🪐", "Reflex", "#4b54b2", timing, 10],
  ["Ocean Shift", "🐚", "Puzzle", "#286d94", slide, "🐚"],
  ["Rune Grid", "✦", "Puzzle", "#973f89", lights, 8],
  ["Sky Pairs", "☁️", "Cards", "#3c70a3", memory, ["☁️","🌙","⭐","🌈","☀️","⚡"]],
];
const extraGames = [
  ["Avatar", "🎭", "Adventure", "#1d4ed8", memory, ["🎭","🌳","✨","💧","🌙","🔥"], 12],
  ["Mines", "💣", "Puzzle", "#0f766e", minesPlay, 3, 13],
  ["Gorus", "𓂀", "Casino", "#b45309", order, ["𓂀","☀","🏺","🐍","👑","⚖","🗝","💎"], 14],
  ["Aviator", "✈", "Reflex", "#b91c1c", timing, 14, 15],
  ["Car Roulette", "🏎", "Casino", "#2563eb", timing, 12, 16],
  ["Andar Bahar", "🂡", "Cards", "#9333ea", rankDuel, null, 17],
  ["7 Up Down", "🎲", "Dice", "#d97706", memory, ["⚀","⚁","⚂","⚃","⚄","⚅"], 18],
  ["Jhandi Munda", "🏴", "Dice", "#7c3aed", memory, ["♛","🏴","♠","♥","♣","♦"], 19],
  ["Ludo Royale", "♟", "Board", "#0284c7", slide, "🎲", 20],
  ["Point Rummy", "🃏", "Cards", "#15803d", order, ["2","3","4","5","6","7","8","9","10","J","Q","K","A"], 21],
  ["Roulette VIP", "🎡", "Casino", "#991b1b", timing, 15, 22],
  ["Blackjack 21", "🂱", "Cards", "#4338ca", memory, ["A♠","K♥","Q♦","J♣","10","21"], 23],
  ["Plinko", "🟣", "Arcade", "#c2410c", lights, 6, 24],
  ["Color King", "🔮", "Puzzle", "#7e22ce", lights, 7, 25],
  ["Sic Bo", "🎲", "Dice", "#b91c1c", order, ["1","2","3","4","5","6","7","8"], 26],
  ["Baccarat", "🎴", "Cards", "#1e40af", order, ["1","2","3","4","5","6","7","8","9"], 27],
  ["Spin Wheel", "🎡", "Reflex", "#047857", timing, 18, 28],
  ["Fish Hunter", "🐠", "Arcade", "#0369a1", timing, 14, 29],
  ["Mega Slots", "🎰", "Slots", "#b45309", memory, ["7️⃣","🍒","🔔","💎","★","⚡"], 30],
  ["Bingo Bash", "🎱", "Numbers", "#6d28d9", order, ["10","20","30","40","50","60","70","80","90"], 31],
  ["Tower Rush", "🏰", "Puzzle", "#a16207", slide, "🏰", 32],
  ["Penalty Kick", "⚽", "Sports", "#0d9488", timing, 11, 33],
  ["Viking Gold", "🪓", "Adventure", "#1d4ed8", memory, ["🪓","🛡","⚔","👑","🪙","🔥"], 35],
  ["Keno Blast", "🟣", "Lottery", "#7e22ce", order, ["7","14","21","28","35","42","49","56"], 36],
  ["Coin Flip", "🪙", "Luck", "#c2410c", timing, 10, 37],
  ["Crash Rocket", "🚀", "Reflex", "#4f46e5", timing, 17, 38],
  ["Tiger Temple", "🐅", "Puzzle", "#15803d", lights, 9, 39],
  ["Dragon Pearl", "🐉", "Cards", "#059669", memory, ["🐉","🔮","💎","🐚","🔥","⭐"], 40],
  ["Safari Loot", "🦁", "Adventure", "#a16207", slide, "🦁", 41],
  ["Fruit Fiesta", "🍒", "Arcade", "#be123c", memory, ["🍒","🍉","🍍","🔔","🍇","🍓"], 42],
  ["Pharaoh Vault", "🏺", "Puzzle", "#b45309", lights, 10, 43],
  ["Ninja Blade", "⚔", "Reflex", "#991b1b", timing, 16, 44],
  ["Pool 8-Ball", "🎱", "Sports", "#166534", order, ["1","2","3","4","5","6","7","8"], 45],
  ["Cyber Vault", "🔐", "Puzzle", "#0f766e", minesPlay, 4, 47],
  ["Limbo Jet", "🛩", "Reflex", "#1d4ed8", timing, 19, 48],
];
const themes = [...baseGames, ...extraGames];
const [featured] = themes;
const dragonTiger = ["Dragon Tiger", "🐉 🐅", "Cards", "#25768a", rankDuel, null, 0];
const horseRacing = ["Horse Racing", "🐎", "Racing", "#ca8a04", timing, 13, 34];
const cricketStar = ["Cricket Star", "🏏", "Sports", "#0284c7", timing, 15, 46];
const classicRoulette = ["Roulette", "🎡", "Casino", "#15803d", timing, 15, 49];
const jhandiMunda = ["Jhandi Munda", "🎲", "Casino", "#0f766e", timing, 15, 50];
const streetRace = ["Street Race", "🏎️", "Crash", "#0284c7", timing, 15, 51];
themes.splice(1, 0, streetRace, jhandiMunda, dragonTiger, horseRacing, cricketStar, classicRoulette);
const challengeCount = themes.length;
const get = selector => document.querySelector(selector);
const tiles = get("#tiles");
const dialog = get("#dialog");
const splash = get("#splash");
const drawer = get("#more-drawer");
const board = get("#board");
const controls = get("#controls");
const status = get("#status");
const search = get("#search");

let cleanup = () => {};
function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

let activeAccount = stored("codexmaster-active-account", null);
let loggedIn = stored("codexmaster-logged-in", false) === true;
const savedPhones = stored("codexmaster-phone-profiles", {});
const phoneAccount = () => typeof activeAccount === "string" && activeAccount.startsWith("phone-");
const isValidAccount = account => account === "guest" || account === "main" || (typeof account === "string" && account.startsWith("phone-") && Object.hasOwn(savedPhones, account));
const defaultName = () => activeAccount === "guest" ? "Local Guest" : phoneAccount() ? "Mobile Player" : "Player Codex";
let sortOrder = stored("codexmaster-sort", "featured");
let customOrder = stored("codexmaster-custom-order", []);
let smoothScroll = stored("codexmaster-smooth-scroll", true);
const recordsKey = () => phoneAccount() ? "codexmaster-records-" + activeAccount : activeAccount === "guest" ? "codexmaster-guest-records" : "codexmaster-arcade-records";
const vaultKey = () => phoneAccount() ? "codexmaster-vault-" + activeAccount : activeAccount === "guest" ? "codexmaster-guest-vault" : "codexmaster-arcade-vault";
const walletKey = () => phoneAccount() ? "codexmaster-wallet-" + activeAccount : activeAccount === "guest" ? "codexmaster-guest-wallet" : "codexmaster-arcade-wallet";
let records = {};
let vaultPoints = 0;

function defaultWallet() {
  return {
    cash: 10,
    deposit: 0,
    bonus: 0,
    bonusCash: 0,
    referCash: 0,
    invites: 0,
    xp: 0,
    depositHistory: [],
    withdrawHistory: [],
    kyc: null,
    dailyLastClaim: 0,
    dailyStreak: 0,
    gullakStartedAt: Date.now(),
    newcomerClaimed: [false, false, false, false],
    freeTaskDone: { invite: false, withdraw: false, winAmount: 0 },
    freeClaimed: false,
    spinsLeft: 1,
    spinEarned: 70,
    vipClaimed: { daily: 0, weekly: 0, monthly: 0 },
    redeemedCodes: [],
    ideaRewarded: false,
    emails: [
      { id: 1, title: "Welcome Bonus ₹10", body: "Your new account has been credited with ₹10 starting balance.", bonus: 0, read: false },
      { id: 2, title: "VIP & Cashback Ready", body: "Try Dragon Tiger, Jackpot 3Patti, and 7-Daily Rewards to earn more.", bonus: 2, read: false },
    ],
  };
}
let wallet = defaultWallet();
function loadWallet() {
  const saved = stored(walletKey(), null);
  wallet = saved && typeof saved === "object" ? { ...defaultWallet(), ...saved } : defaultWallet();
  if (!wallet.freeTaskDone) wallet.freeTaskDone = { invite: false, withdraw: false, winAmount: 0 };
  if (!Array.isArray(wallet.newcomerClaimed) || wallet.newcomerClaimed.length < 4) wallet.newcomerClaimed = [false, false, false, false];
  if (!wallet.vipClaimed) wallet.vipClaimed = { daily: 0, weekly: 0, monthly: 0 };
  if (!Array.isArray(wallet.redeemedCodes)) wallet.redeemedCodes = [];
  if (!Array.isArray(wallet.emails)) wallet.emails = defaultWallet().emails;
}
function saveWallet() {
  store(walletKey(), wallet);
}

const profileKey = () => phoneAccount() ? "codexmaster-player-" + activeAccount : activeAccount === "guest" ? "codexmaster-guest" : "codexmaster-player";
let profile;
function loadProfile() {
  profile = stored(profileKey(), null);
  if (profile && typeof profile.name === "string" && /^CX-[0-9A-F]{8}$/.test(profile.id)) {
    if (!Number.isInteger(profile.avatarIndex)) profile.avatarIndex = 0;
    return;
  }
  const id = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase().padStart(8, "0");
  profile = { name: defaultName(), id: "CX-" + id, avatarIndex: 0, photo: "" };
  saveProfile();
}

function saveProfile() {
  store(profileKey(), profile);
}

function applyAvatar(nodeEl, prof = profile) {
  if (!nodeEl) return;
  if (prof?.photo) {
    nodeEl.classList.add("custom");
    nodeEl.style.backgroundImage = `url(${prof.photo})`;
    nodeEl.style.removeProperty("--av-x");
    nodeEl.style.removeProperty("--av-y");
  } else {
    nodeEl.classList.remove("custom");
    nodeEl.style.backgroundImage = "";
    const idx = Math.max(0, Math.min(11, prof?.avatarIndex ?? 0));
    nodeEl.style.setProperty("--av-x", ((idx % 4) * 100 / 3) + "%");
    nodeEl.style.setProperty("--av-y", (Math.floor(idx / 4) * 50) + "%");
  }
  nodeEl.textContent = "";
}

function renderProfile() {
  if (!profile) return;
  get("#profile-name").textContent = ["Player Codex", "Local Guest", "Mobile Player"].includes(profile.name) ? tr(profile.name) : profile.name;
  get("#profile-id").textContent = tr("ID {0}", profile.id);
  applyAvatar(get("#profile-avatar"));
  renderPoints();
}

const pointsPerChallenge = 100;
const challengesPerBonus = 5;
const pointsPerBonus = 25;

function progressTotals() {
  const completed = Object.keys(records).length;
  const bonus = Math.floor(completed / challengesPerBonus) * pointsPerBonus;
  return { completed, bonus, total: completed * pointsPerChallenge + bonus };
}

function totalRs() {
  return Math.max(0, Math.round((wallet.cash + progressTotals().total - vaultBalance()) * 100) / 100);
}

function formatTpAmount(n) {
  const v = Math.round(Number(n) * 100) / 100;
  return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function renderPoints() {
  const balance = tr("Rs {0}", totalRs().toLocaleString());
  get("#arcade-points").textContent = balance;
  const arenaBalance = get("#dt-wallet-balance");
  if (arenaBalance) arenaBalance.textContent = balance;
  const tpLobbyBal = get("#tp-lobby-bal");
  if (tpLobbyBal) tpLobbyBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
  const hrBal = get("#hr-wallet-bal");
  if (hrBal) hrBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
  const csBal = get("#cs-wallet-bal");
  if (csBal) csBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
  const rrBal = get("#rr-wallet-bal");
  if (rrBal) rrBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
  const srBal = get("#sr-wallet-bal");
  if (srBal) srBal.textContent = `₹${formatTpAmount(totalRs())}`;
  const jmBal = get("#jm-wallet-bal");
  if (jmBal) jmBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
  const rlBal = get("#rl-wallet-bal");
  if (rlBal) rlBal.textContent = `₹ ${formatTpAmount(totalRs())}`;
}

function vaultBalance() {
  return Number.isSafeInteger(vaultPoints) && vaultPoints > 0
    ? Math.min(vaultPoints, Math.max(0, wallet.cash + progressTotals().total)) : 0;
}

function el(tag, className, text = "") {
  const item = node(tag, text);
  if (className) item.className = className;
  return item;
}

function node(tag, label) {
  const item = document.createElement(tag);
  item.textContent = label;
  return item;
}
function button(label, action, primary = false) {
  const item = node("button", label);
  item.type = "button";
  if (primary) item.className = "primary";
  item.addEventListener("click", action);
  return item;
}
function levelRandom(art, level) {
  let seed = (art + 1) * 10007 + level * 67303;
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function shuffle(values, random = Math.random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function orderedThemes() {
  const games = [...themes];
  if (sortOrder === "name") games.sort(([a], [b]) => gameName(a).localeCompare(gameName(b), language, { numeric: true }));
  if (sortOrder === "unfinished") games.sort(([a], [b]) => Number(Object.hasOwn(records, a)) - Number(Object.hasOwn(records, b)));
  if (sortOrder === "custom") {
    const first = new Map(customOrder.map((name, index) => [name, index]));
    games.sort(([a], [b]) => (first.get(a) ?? themes.length) - (first.get(b) ?? themes.length));
  }
  return games;
}

function decorateTile(tile, theme) {
  const [,,,color,,, art = baseGames.indexOf(theme)] = theme;
  if (theme === dragonTiger) {
    tile.className = "tile duel-tile";
  } else if (theme === cricketStar || theme?.[0] === "Cricket Star" || theme?.[0] === "Cricket Clash") {
    tile.className = "tile cs-tile";
  } else if (theme?.[0] === "Roulette") {
    tile.className = "tile rl-tile";
  } else if (theme?.[0] === "Jhandi Munda") {
    tile.className = "tile jm-tile";
  } else if (theme?.[0] === "Street Race") {
    tile.className = "tile sr-tile";
  } else if (theme?.[0] === "Roulette VIP" || theme?.[0] === "Royal Roulette") {
    tile.className = "tile rr-tile";
  } else if (art >= 12 && art < 32) {
    const idx = art - 12;
    tile.className = "tile pack2";
    tile.style.setProperty("--art-x", (idx % 5) * 25 + "%");
    tile.style.setProperty("--art-y", Math.floor(idx / 5) * 100 / 3 + "%");
  } else if (art >= 32) {
    const idx = art - 32;
    tile.className = "tile pack3";
    tile.style.setProperty("--art-x", (idx % 5) * 25 + "%");
    tile.style.setProperty("--art-y", Math.floor(idx / 5) * 100 / 3 + "%");
  } else {
    tile.className = "tile";
    tile.style.setProperty("--art-x", (art % 4) * 100 / 3 + "%");
    tile.style.setProperty("--art-y", Math.floor(art / 4) * 50 + "%");
  }
  tile.style.setProperty("--tone", color);
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matching = orderedThemes().filter(([name]) => name.toLowerCase().includes(query) || gameName(name).toLowerCase().includes(query));
  tiles.replaceChildren(...matching.map(theme => {
    const [name, icon, type] = theme;
    const tile = button("", () => openGame(theme));
    decorateTile(tile, theme);
    const artwork = node("span", icon);
    artwork.setAttribute("aria-hidden", "true");
    tile.append(artwork, node("strong", gameName(name)), node("small", tr(type)));
    return tile;
  }));
  if (!matching.length) tiles.append(node("p", tr("No matching games.")));
  tiles.scrollLeft = 0;
  updateShelfArrows();
}

const previous = get("#previous");
const next = get("#next");

function updateShelfArrows() {
  const end = Math.max(0, tiles.scrollWidth - tiles.clientWidth);
  previous.disabled = tiles.scrollLeft <= 1;
  next.disabled = tiles.scrollLeft >= end - 1;
}

function moveShelf(direction) {
  const reducedMotion = !smoothScroll || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  tiles.scrollBy({ left: tiles.clientWidth * direction, behavior: reducedMotion ? "instant" : "smooth" });
}

previous.onclick = () => moveShelf(-1);
next.onclick = () => moveShelf(1);
tiles.addEventListener("scroll", updateShelfArrows, { passive: true });
window.addEventListener("resize", updateShelfArrows);
search.oninput = render;

function reset() {
  cleanup();
  cleanup = () => {};
  board.className = "";
  board.replaceChildren();
  controls.replaceChildren();
  get("#instructions").textContent = "";
  status.textContent = "";
}
function openGame(theme) {
  if (theme === featured) {
    openTeenPattiLobby();
    return;
  }
  if (theme === dragonTiger) {
    openDragonTigerArena();
    return;
  }
  if (theme === horseRacing || theme?.[0] === "Horse Racing" || theme?.[0] === "Horse Derby") {
    openHorseRacingArena();
    return;
  }
  if (theme === cricketStar || theme?.[0] === "Cricket Star" || theme?.[0] === "Cricket Clash") {
    openCricketStarArena();
    return;
  }
  if (theme?.[0] === "Roulette") {
    openClassicRouletteArena();
    return;
  }
  if (theme?.[0] === "Jhandi Munda") {
    openJhandiMundaArena();
    return;
  }
  if (theme?.[0] === "Street Race") {
    openStreetRaceArena();
    return;
  }
  if (theme?.[0] === "Roulette VIP" || theme?.[0] === "Royal Roulette") {
    openRoyalRouletteArena();
    return;
  }
  inGameMusic = true;
  syncMusic();
  if (!dialog.open) dialog.showModal();
  reset();
  const [name,,,, play, variant, art, level = 1] = theme;
  get("#title").textContent = gameName(name);
  controls.append(button(tr("Restart"), () => openGame(theme)));
  play(variant, (score, unit) => {
    const best = Math.min(score, records[name]?.score ?? Infinity);
    records[name] = { score: best, unit };
    wallet.freeTaskDone.winAmount = Math.min(50, (wallet.freeTaskDone.winAmount || 0) + 25);
    if (wallet.bonus > 0) {
      const converted = Math.min(wallet.bonus, Math.max(1, Math.round(wallet.bonus * 0.1)));
      wallet.bonus = Math.max(0, wallet.bonus - converted);
      wallet.bonusCash += converted;
    }
    saveWallet();
    renderPoints();
    try { localStorage.setItem(recordsKey(), JSON.stringify(records)); } catch {}
    status.textContent = tr("Complete · {0} {1} · best {2}", score, tr(unit), best);
  }, level, level === 1 ? Math.random : levelRandom(art, level));
}
const featureModal = get("#feature-modal");
const hubScreen = get("#hub-screen");
let hubBackHandler = null;
let hubCleanup = () => {};
let countdownTimer = null;

function stopCountdown() {
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
}
featureModal.addEventListener("close", stopCountdown);

function closeHubScreen() {
  stopCountdown();
  hubCleanup();
  hubCleanup = () => {};
  inGameMusic = false;
  if (typeof hubBackHandler === "function") {
    const next = hubBackHandler;
    hubBackHandler = null;
    next();
    syncMusic();
    return;
  }
  hubScreen.hidden = true;
  hubScreen.replaceChildren();
  syncMusic();
}

window.closeArcadeGame = () => {
  if (drawer.open) { drawer.close(); return true; }
  if (splash.open) return true;
  if (featureModal.open) { featureModal.close(); return true; }
  if (!hubScreen.hidden) { closeHubScreen(); return true; }
  if (!dialog.open) return false;
  reset();
  dialog.close();
  return true;
};
get("#close").onclick = window.closeArcadeGame;
dialog.addEventListener("close", () => {
  if (!dialog.open) {
    reset();
    inGameMusic = false;
    syncMusic();
  }
});
get("#featured-play").onclick = () => openTeenPattiLobby();
const featuredHeroEl = get(".featured");
if (featuredHeroEl) {
  featuredHeroEl.style.cursor = "pointer";
  featuredHeroEl.onclick = event => {
    if (!event.target.closest("button")) openTeenPattiLobby();
  };
}
function showRecords() {
  reset();
  get("#title").textContent = tr("Personal Records");
  Object.entries(records).forEach(([name, result]) => board.append(node("p", gameName(name) + " · " + result.score + " " + tr(result.unit))));
  if (!board.children.length) board.append(node("p", tr("Complete a game to set your first record.")));
  if (!dialog.open) dialog.showModal();
}

function showEarnPoints() {
  const nextGame = themes.find(([name]) => !Object.hasOwn(records, name));
  reset();
  get("#title").textContent = tr("Earn Rs");
  board.append(node("p", tr("Earn Rs {0} the first time you complete each challenge.", pointsPerChallenge)));
  if (nextGame) controls.append(button(tr("Play {0}", gameName(nextGame[0])), () => openGame(nextGame), true));
  else board.append(node("p", tr("You have completed every challenge.")));
  if (!dialog.open) dialog.showModal();
}

function formatDuration(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function openPromoModal(buildContent, extraClass = "") {
  stopCountdown();
  if (drawer.open) drawer.close();
  if (dialog.open) { reset(); dialog.close(); }
  const card = el("div", ("promo-card " + extraClass).trim());
  const closeBtn = button("✕", () => featureModal.close());
  closeBtn.className = "promo-close";
  closeBtn.setAttribute("aria-label", tr("Close"));
  card.append(closeBtn);
  buildContent(card);
  featureModal.replaceChildren(card);
  if (!featureModal.open) featureModal.showModal();
}

function openBonusModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const badge = el("div", "promo-badge", tr("BONUS"));
    const lead = el("p", "promo-lead", tr("When you lose the game, the bonus will be converted into cash at 10% of the lost amount"));
    const stage = el("div", "bonus-stage");
    const left = el("div", "bonus-pedestal");
    const bonusAmt = el("div", "bonus-amount", `₹${wallet.bonus}`);
    left.append(el("div", "bonus-icon", "🏺"), el("strong", "", tr("Bonus")), bonusAmt);
    const right = el("div", "bonus-pedestal");
    const cashAmt = el("div", "bonus-amount", `₹${wallet.bonusCash}`);
    const collectBtn = button(tr("COLLECT"), () => {
      if (wallet.bonusCash <= 0) {
        statusLine.textContent = tr("No bonus cash ready to collect yet.");
        return;
      }
      const collected = wallet.bonusCash;
      wallet.cash += collected;
      wallet.bonusCash = 0;
      saveWallet();
      renderPoints();
      cashAmt.textContent = "₹0";
      statusLine.textContent = tr("Collected ₹{0} into your cash balance!", collected);
    });
    collectBtn.className = "btn-green";
    right.append(el("div", "bonus-icon", "🪙"), el("strong", "", tr("Cash")), cashAmt, collectBtn);
    stage.append(left, el("div", "bonus-arrow", "»"), right);
    card.append(badge, lead, stage, statusLine);
  });
}

function openCashbackModal() {
  openPromoModal(card => {
    card.append(
      el("div", "promo-badge", tr("SUPER CASH BACK")),
      el("div", "cashback-pill", tr("Get 200%")),
      el("div", "bonus-icon", "🧰"),
      (() => {
        const box = el("div", "cashback-box");
        for (const [label, value] of [[tr("Cash"), "₹500"], [tr("Task Cashback"), "₹1000"], [tr("Total Get"), "₹1500"]]) {
          const col = el("div", "");
          col.append(el("small", "", label), el("strong", "", value));
          box.append(col);
        }
        return box;
      })(),
      (() => {
        const btn = button(tr("Add Cash ₹500"), () => { featureModal.close(); openAddCashScreen(500); });
        btn.className = "btn-green";
        return btn;
      })(),
      (() => {
        const other = button(tr("Other Amount>>"), () => { featureModal.close(); openAddCashScreen(100); });
        other.className = "link-ghost";
        return other;
      })()
    );
  });
}

function openFreeBonusModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const inviteDone = wallet.freeTaskDone.invite || wallet.invites > 0 ? 1 : 0;
    const withdrawDone = wallet.freeTaskDone.withdraw || wallet.withdrawHistory.length > 0 ? 1 : 0;
    const winAmt = Math.min(50, wallet.freeTaskDone.winAmount || 0);
    const list = el("div", "task-list");
    const tasks = [
      [tr("Successfully invite 1 player to register for the game ({0}/1)", inviteDone), () => { featureModal.close(); openReferScreen("earn"); }],
      [tr("Make a withdrawal in Refer&Earn ({0}/1)", withdrawDone), () => { featureModal.close(); openReferScreen("cash"); }],
      [tr("Win 50 rupees at Dragon Tiger / Arcade ({0}/50)", winAmt), () => { featureModal.close(); openGame(dragonTiger); }],
    ];
    for (const [label, action] of tasks) {
      const row = el("div", "task-row");
      const go = button(tr("Go"), action);
      go.className = "btn-green";
      row.append(el("span", "", label), go);
      list.append(row);
    }
    const claimBtn = button(wallet.freeClaimed ? tr("Claimed ₹100") : tr("Claim ₹100"), () => {
      if (wallet.freeClaimed) return;
      if (!inviteDone || !withdrawDone || winAmt < 50) {
        statusLine.textContent = tr("Complete all 3 tasks first to claim ₹100.");
        return;
      }
      wallet.freeClaimed = true;
      wallet.cash += 100;
      saveWallet();
      renderPoints();
      claimBtn.disabled = true;
      claimBtn.textContent = tr("Claimed ₹100");
      statusLine.textContent = tr("₹100 free bonus added to your balance!");
    });
    claimBtn.className = "btn-green";
    if (wallet.freeClaimed) claimBtn.disabled = true;
    card.append(
      el("div", "promo-badge", tr("FREE BONUS")),
      el("p", "promo-lead", tr("Get a free bonus if you complete all the tasks · ₹100")),
      list,
      claimBtn,
      statusLine
    );
  });
}

function openDailyRewardsModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const rewards = [5, 8, 10, 12, 15, 20, 25];
    const dayMs = 24 * 60 * 60 * 1000;
    const reels = [el("div", "daily-reel", "?"), el("div", "daily-reel", "?"), el("div", "daily-reel", "?")];
    const reelsWrap = el("div", "daily-reels");
    reelsWrap.append(...reels);
    const actionWrap = el("div", "");
    function refreshDaily() {
      const remaining = (wallet.dailyLastClaim + dayMs) - Date.now();
      if (remaining > 0) {
        const timer = el("div", "daily-timer", `${tr("Get next time")} ${formatDuration(remaining)}`);
        actionWrap.replaceChildren(timer);
      } else {
        const spinBtn = button(tr("Claim Daily Reward"), () => {
          const reward = rewards[wallet.dailyStreak % rewards.length];
          wallet.dailyLastClaim = Date.now();
          wallet.dailyStreak += 1;
          wallet.cash += reward;
          saveWallet();
          renderPoints();
          reels.forEach(r => { r.textContent = `₹${reward}`; });
          statusLine.textContent = tr("Day {0} reward: ₹{1} added!", ((wallet.dailyStreak - 1) % 7) + 1, reward);
          refreshDaily();
        });
        spinBtn.className = "btn-green";
        actionWrap.replaceChildren(spinBtn);
      }
    }
    refreshDaily();
    countdownTimer = setInterval(refreshDaily, 1000);
    card.append(
      el("div", "promo-badge", tr("7 Daily Rewards")),
      reelsWrap,
      actionWrap,
      statusLine
    );
  }, "daily-marquee");
}

function openNewcomerModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const grid = el("div", "chest-grid");
    const prizes = [15, 10, 20, 25];
    prizes.forEach((amt, idx) => {
      const box = el("div", "chest-card");
      const claimed = wallet.newcomerClaimed[idx];
      const icon = el("span", "", claimed ? "🪙" : "🧰");
      const btn = button(claimed ? `₹${amt}` : idx === 1 || idx === 0 ? tr("Claim") : "?", () => {
        if (wallet.newcomerClaimed[idx]) return;
        if (idx > 0 && !wallet.newcomerClaimed[idx - 1]) {
          statusLine.textContent = tr("Claim the previous treasure chest first.");
          return;
        }
        wallet.newcomerClaimed[idx] = true;
        wallet.cash += amt;
        wallet.referCash += amt;
        saveWallet();
        renderPoints();
        btn.textContent = `₹${amt}`;
        btn.disabled = true;
        icon.textContent = "🪙";
        statusLine.textContent = tr("Claimed ₹{0} newcomer reward!", amt);
      });
      btn.className = claimed ? "" : "btn-green";
      btn.disabled = claimed;
      box.append(icon, btn);
      grid.append(box);
    });
    const shareBtn = button(tr("Share To WhatsApp"), () => {
      wallet.freeTaskDone.invite = true;
      wallet.invites += 1;
      saveWallet();
      statusLine.textContent = tr("Invite shared! Referral progress updated.");
    });
    shareBtn.className = "btn-green";
    card.append(
      el("div", "promo-badge", tr("Newcomer Rewards")),
      el("p", "promo-lead", tr("Open the four treasure chests to collect rewards up to ₹70.")),
      grid,
      shareBtn,
      statusLine
    );
  });
}

function openHubSheet(title, backFn, buildBody, rightControl = null) {
  stopCountdown();
  hubCleanup();
  hubCleanup = () => {};
  if (drawer.open) drawer.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = backFn;
  hubScreen.className = "hub-sheet";
  const bar = el("div", "hub-bar");
  const backBtn = button("❮", closeHubScreen);
  backBtn.className = "hub-back";
  backBtn.setAttribute("aria-label", tr("Back"));
  const left = el("div", "hub-bar-left");
  left.append(backBtn, el("strong", "", title));
  const right = el("div", "hub-bar-right");
  if (rightControl) right.append(rightControl);
  bar.append(left, right);
  const body = el("div", "hub-body");
  buildBody(body);
  hubScreen.replaceChildren(bar, body);
  hubScreen.hidden = false;
}

function openAddCashScreen(preselect = 500, backFn = null) {
  const tiers = [
    [11, 0], [30, 0], [50, 0], [100, 5], [300, 15], [500, 20],
    [1000, 25], [3000, 30], [5000, 35], [10000, 35], [20000, 35]
  ];
  const methods = [["UPI-VIP", "+20% Extra"], ["UPI-PA", ""], ["UPI-RA", ""], ["UPI-GL", ""], ["UPI-SE", ""], ["UPI-CS", ""]];
  let selectedAmt = preselect;
  let selectedBonusPct = tiers.find(([a]) => a === preselect)?.[1] ?? 20;
  let selectedMethod = "UPI-VIP";

  const histBtn = button(tr("History"), () => openDepositHistoryScreen(() => openAddCashScreen(selectedAmt, backFn)));
  histBtn.className = "hub-pill";

  openHubSheet(tr("Add Cash"), backFn, body => {
    const statusLine = el("p", "hub-status");
    const banner = el("div", "sheet-banner");
    const totalEl = el("strong", "", "");
    const cashEl = el("strong", "", "");
    const bonusEl = el("strong", "", "");
    const cta = button("", () => {
      const bonusAmt = Math.round((selectedAmt * selectedBonusPct) / 100);
      const orderId = String(Date.now()).slice(-9);
      wallet.cash += selectedAmt;
      wallet.deposit += selectedAmt;
      wallet.bonus += bonusAmt;
      wallet.depositHistory.unshift({ id: orderId, amount: selectedAmt, bonus: bonusAmt, method: selectedMethod, date: new Date().toLocaleString(), status: "Completed" });
      saveWallet();
      renderPoints();
      statusLine.textContent = tr("Added Rs {0} (+₹{1} bonus) via {2}. Order #{3}", selectedAmt, bonusAmt, selectedMethod, orderId);
    });
    cta.className = "btn-blue sheet-cta";

    function syncSummary() {
      const bonusAmt = Math.round((selectedAmt * selectedBonusPct) / 100);
      totalEl.textContent = `₹${selectedAmt + bonusAmt}`;
      cashEl.textContent = `₹${selectedAmt}`;
      bonusEl.textContent = `₹${bonusAmt}`;
      cta.textContent = tr("Add Cash ₹{0}", selectedAmt);
    }

    for (const [label, strong] of [[tr("TOTAL GET"), totalEl], [tr("CASH"), cashEl], [tr("BONUS"), bonusEl]]) {
      const col = el("div", "");
      col.append(el("small", "", label), strong);
      banner.append(col);
    }

    const amtCard = el("div", "sheet-card");
    const amtGrid = el("div", "amount-grid");
    const amtButtons = tiers.map(([amt, pct]) => {
      const chip = button("", () => {
        selectedAmt = amt;
        selectedBonusPct = pct;
        amtButtons.forEach(b => b.classList.toggle("active", b === chip));
        syncSummary();
      });
      chip.className = amt === selectedAmt ? "amount-chip active" : "amount-chip";
      if (pct > 0) chip.append(el("small", "", tr("Bonus {0}%", pct)));
      chip.append(el("span", "", `₹${amt}`));
      return chip;
    });
    amtGrid.append(...amtButtons);
    amtCard.append(el("strong", "", tr("Select payment amount")), amtGrid);

    const methodCard = el("div", "sheet-card");
    const methodGrid = el("div", "amount-grid");
    const methodButtons = methods.map(([name, tag]) => {
      const chip = button("", () => {
        selectedMethod = name;
        methodButtons.forEach(b => b.classList.toggle("active", b === chip));
      });
      chip.className = name === selectedMethod ? "amount-chip active" : "amount-chip";
      if (tag) chip.append(el("small", "", tag));
      chip.append(el("span", "", name));
      return chip;
    });
    methodGrid.append(...methodButtons);
    methodCard.append(el("strong", "", tr("Select payment method")), methodGrid);

    syncSummary();
    body.append(banner, amtCard, methodCard, cta, statusLine);
  }, histBtn);
}

function openHistoryScreen(title, notice, compTitle, compLabels, items, emptyText, backFn) {
  openHubSheet(`${title} (${tr("ID {0}", profile?.id || "LOCAL")})`, backFn, body => {
    const comp = el("div", "comp-bar");
    const steps = el("div", "comp-steps");
    for (const [t, v] of compLabels) {
      const d = el("div", "");
      d.append(el("strong", "", t), el("div", "", v));
      steps.append(d);
    }
    comp.append(el("strong", "", compTitle), steps);
    body.append(el("p", "sheet-note", notice), comp);
    if (!items.length) {
      body.append(el("div", "sheet-card", emptyText));
      return;
    }
    for (const item of items) {
      const row = el("div", "history-row");
      row.append(
        el("div", "", `₹${item.amount} · ${item.method || "KYC"}`),
        el("small", "", `${tr("Order ID")} ${item.id} · ${item.date}`),
        el("strong", "", item.status)
      );
      body.append(row);
    }
  });
}

function openDepositHistoryScreen(backFn) {
  openHistoryScreen(
    tr("Deposit History"),
    tr("Deposits are usually credited within minutes."),
    tr("Deposit Delay Compensation"),
    [["0-60min", tr("No compensation")], ["1-12h", "+₹50"], ["12-24h", "+₹100"], ["1d+", "+₹200"]],
    wallet.depositHistory,
    tr("No deposit records yet."),
    backFn
  );
}

function openWithdrawHistoryScreen(backFn) {
  openHistoryScreen(
    tr("Withdraw History"),
    tr("Withdrawals are usually processed within minutes."),
    tr("Withdraw Delay Compensation"),
    [["0-60min", tr("No compensation")], ["1-12h", "+₹4"], ["12-24h", "+1%"], ["1d+", "+3%"]],
    wallet.withdrawHistory,
    tr("No withdrawal records yet."),
    backFn
  );
}

function openVerifyKycScreen(backFn) {
  openHubSheet(tr("VERIFY KYC"), backFn, body => {
    const statusLine = el("p", "hub-status");
    const form = el("form", "kyc-form sheet-card");
    const phoneInput = node("input", "");
    phoneInput.type = "tel";
    phoneInput.required = true;
    phoneInput.placeholder = tr("10-digit mobile number");
    phoneInput.value = wallet.kyc?.phone || "";
    const nameInput = node("input", "");
    nameInput.required = true;
    nameInput.placeholder = tr("Enter your name");
    nameInput.value = wallet.kyc?.name || profile?.name || "";
    const emailInput = node("input", "");
    emailInput.type = "email";
    emailInput.required = true;
    emailInput.placeholder = tr("Enter your email");
    emailInput.value = wallet.kyc?.email || "";
    const okBtn = button(tr("OK"), () => {});
    okBtn.type = "submit";
    okBtn.className = "btn-blue sheet-cta";
    form.append(
      (() => { const l = node("label", "🇮🇳 " + tr("Mobile number")); l.append(phoneInput); return l; })(),
      el("small", "", tr("You can use your phone number to log in.")),
      (() => { const l = node("label", tr("Name")); l.append(nameInput); return l; })(),
      (() => { const l = node("label", tr("Email")); l.append(emailInput); return l; })(),
      okBtn,
      statusLine
    );
    form.onsubmit = event => {
      event.preventDefault();
      const digits = phoneInput.value.trim().replace(/[\s()-]/g, "");
      if (!/^(?:\+91|91)?([6-9][0-9]{9})$/.test(digits)) {
        statusLine.textContent = tr("Enter a valid 10-digit Indian mobile number.");
        return;
      }
      wallet.kyc = { phone: digits.slice(-10), name: nameInput.value.trim(), email: emailInput.value.trim() };
      saveWallet();
      backFn();
    };
    body.append(form);
  });
}

function openWithdrawScreen(backFn = null) {
  const amounts = [100, 300, 500, 1000, 2000, 3000, 5000, 10000, 20000];
  let selectedAmt = 100;
  const histBtn = button(tr("History"), () => openWithdrawHistoryScreen(() => openWithdrawScreen(backFn)));
  histBtn.className = "hub-pill";

  openHubSheet(tr("Withdraw"), backFn, body => {
    const statusLine = el("p", "hub-status");
    const bal = totalRs();
    const banner = el("div", "sheet-banner");
    for (const [label, value] of [
      [tr("Withdrawable Balance"), `₹${bal}`],
      [tr("Deposit Amount"), `₹${wallet.deposit}`],
      [tr("Total Balance"), `₹${bal}`]
    ]) {
      const col = el("div", "");
      col.append(el("small", "", label), el("strong", "", value));
      banner.append(col);
    }

    const card = el("div", "sheet-card");
    const grid = el("div", "amount-grid");
    const cta = button(wallet.kyc ? tr("Withdraw ₹{0}", selectedAmt) : tr("Verify KYC"), () => {
      if (!wallet.kyc) {
        openVerifyKycScreen(() => openWithdrawScreen(backFn));
        return;
      }
      if (selectedAmt > totalRs()) {
        statusLine.textContent = tr("Insufficient balance for ₹{0}. Play challenges or Add Cash first.", selectedAmt);
        return;
      }
      const orderId = String(Date.now()).slice(-9);
      wallet.cash -= selectedAmt;
      wallet.deposit = Math.max(0, wallet.deposit - selectedAmt);
      wallet.freeTaskDone.withdraw = true;
      wallet.withdrawHistory.unshift({ id: orderId, amount: selectedAmt, method: "KYC-UPI", date: new Date().toLocaleString(), status: "Processing" });
      saveWallet();
      renderPoints();
      openWithdrawScreen(backFn);
    });
    cta.className = "btn-blue sheet-cta";

    const chips = amounts.map(amt => {
      const chip = button(`₹${amt}`, () => {
        selectedAmt = amt;
        chips.forEach(c => c.classList.toggle("active", c === chip));
        if (wallet.kyc) cta.textContent = tr("Withdraw ₹{0}", selectedAmt);
      });
      chip.className = amt === selectedAmt ? "amount-chip active" : "amount-chip";
      return chip;
    });
    grid.append(...chips);
    card.append(
      el("strong", "", tr("Select Withdraw Amount")),
      grid,
      el("small", "", tr("1. No fees. What you withdraw is what you get.")),
      el("small", "", tr("2. Withdrawals are usually processed within 1 min."))
    );
    const note = !wallet.kyc ? el("p", "", tr("Please verify your information before withdrawing.")) : null;
    body.append(banner, card, ...(note ? [note] : []), cta, statusLine);
  }, histBtn);
}

function openDragonTigerArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  let alive = true;
  let roundTimers = [];
  let roundInterval = 0;
  function clearRoundTimers() {
    clearInterval(roundInterval);
    roundInterval = 0;
    while (roundTimers.length) clearTimeout(roundTimers.pop());
  }
  function after(fn, ms) {
    const id = setTimeout(() => { if (alive) fn(); }, ms);
    roundTimers.push(id);
    return id;
  }
  hubCleanup = () => {
    alive = false;
    clearRoundTimers();
    try { window.CodexTts?.stop?.(); } catch {}
    try { window.speechSynthesis?.cancel?.(); } catch {}
  };
  function speakDealer(text, flush = false) {
    if (!soundVolume || document.hidden || !text) return;
    if (window.CodexTts?.speak) {
      try { window.CodexTts.speak(text, flush); return; } catch {}
    }
    try {
      if (!("speechSynthesis" in window)) return;
      if (flush) window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices?.() || [];
      const female = voices.find(v => /female|samantha|victoria|karen|zira|veena|lekha|google us english|google uk english female/i.test(v.name));
      if (female) u.voice = female;
      u.lang = "en-US";
      u.pitch = 1.24;
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    } catch {}
  }
  inGameMusic = true;
  syncMusic();
  hubScreen.className = "rank-arena";
  hubScreen.replaceChildren();
  hubScreen.hidden = false;
  const labels = ["Dragon", "Tie", "Tiger"];
  const symbols = ["D", "=", "T"];
  const playerPool = [
    "Rohan_77", "Aarav99", "Priya_X", "KabirPro", "Vikram08",
    "Neha_K", "Arjun24", "Riya_S", "Dev_88", "Karan_91",
    "Simran_5", "Rahul_G", "Ananya3", "Sid_Pro", "Pooja_21", "Amit_7"
  ];
  const names = shuffle([...playerPool]).slice(0, 5);
  const avatarPool = shuffle(Array.from({ length: 12 }, (_, idx) => idx)).slice(0, 5);
  const seatCoords = [
    { x: 8.5, y: 24.5 },
    { x: 7.8, y: 47.5 },
    { x: 7.2, y: 70.5 },
    { x: 92.0, y: 31.0 },
    { x: 92.8, y: 58.0 }
  ];
  const initialBalances = names.map(() => (60 + Math.floor(Math.random() * 240)) * 50);
  const storageKey = recordsKey() + "-rank-arena-v1";
  const cardBackSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><rect width="100" height="140" rx="10" fill="#172554" stroke="#facc15" stroke-width="5"/><rect x="9" y="9" width="82" height="122" rx="6" fill="#1e3a8a" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/><circle cx="50" cy="70" r="22" fill="#0f172a" stroke="#facc15" stroke-width="3"/><path d="M50 52 L64 70 L50 88 L36 70 Z" fill="#facc15"/></svg>');
  let history = [];
  let points = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Number.isSafeInteger(saved?.points) && saved.points >= 0) points = saved.points;
    if (Array.isArray(saved?.history)) history = saved.history.filter(n => [0,1,2].includes(n)).slice(-30);
  } catch {}
  let answer = 0;
  let roundNum = 0;
  let drawnRanks = [0, 0];
  let drawnCards = [];
  let phase = "betting";
  let seconds = 12;
  let bets = [0, 0, 0];
  let totalLaneBets = [0, 0, 0];
  let playerBets = names.map(() => [0, 0, 0]);
  let noticeTimer = 0;
  const header = el("header","ra-hero");
  const back = button("❮", closeHubScreen);
  back.setAttribute("aria-label",tr("Return to lobby"));
  const pair = el("div","ra-pair");
  const cards = [el("img","ra-card"),el("img","ra-card")];
  pair.append(cards[0],el("strong","","VS"),cards[1]);
  header.append(back,pair);
  const body = el("div","ra-body");
  const left = el("aside","ra-seats"), right = el("aside","ra-seats");
  const playerBalances = [...initialBalances];
  const seatPortraits = [];
  const seatNameEls = [];
  const botLabels = names.map((name,i) => {
    const seat = el("div","ra-seat ra-bot-" + i);
    const portrait = el("span","avatar-sprite ra-avatar");
    applyAvatar(portrait,{avatarIndex:avatarPool[i]});
    const nameEl = el("b","",name);
    const score = el("small","",tr("Rs {0}",playerBalances[i].toLocaleString()));
    seatPortraits.push(portrait);
    seatNameEls.push(nameEl);
    seat.append(portrait,nameEl,score);
    (i < 3 ? left : right).append(seat);
    return score;
  });
  function rotateSeat(i) {
    const inUseNames = new Set(names);
    const availableNames = playerPool.filter(n => !inUseNames.has(n));
    const nextName = availableNames.length ? availableNames[Math.floor(Math.random() * availableNames.length)] : playerPool[Math.floor(Math.random() * playerPool.length)];
    const inUseAvs = new Set(avatarPool);
    const availableAvs = Array.from({ length: 12 }, (_, idx) => idx).filter(a => !inUseAvs.has(a));
    const nextAv = availableAvs.length ? availableAvs[Math.floor(Math.random() * availableAvs.length)] : Math.floor(Math.random() * 12);
    names[i] = nextName;
    avatarPool[i] = nextAv;
    playerBalances[i] = (60 + Math.floor(Math.random() * 240)) * 50;
    seatNameEls[i].textContent = nextName;
    applyAvatar(seatPortraits[i], { avatarIndex: nextAv });
  }
  const table = el("main","ra-table");
  const strip = el("div","ra-strip");
  const recent = el("div","ra-recent");
  function buildTrendColumns(items) {
    const cols = [];
    let currentCol = [];
    let lastVal = null;
    for (const val of items) {
      if (lastVal === null || (val === lastVal && currentCol.length < 6)) {
        currentCol.push(val);
      } else {
        cols.push(currentCol);
        currentCol = [val];
      }
      lastVal = val;
    }
    if (currentCol.length) cols.push(currentCol);
    return cols.slice(-20);
  }
  const trend = button("↗ Trend",() => {
    const popup = el("dialog","ra-popup ra-trend-popup");
    const head = el("div","ra-trend-head");
    const closeX = button("✕",() => popup.close());
    closeX.className = "ra-trend-close";
    closeX.setAttribute("aria-label",tr("Close"));
    head.append(el("h2","",tr("Trend")),closeX);

    const sample = history.slice(-20);
    const totalCount = sample.length;
    const dCount = sample.filter(n => n === 0).length;
    const tCount = sample.filter(n => n === 2).length;
    const dPct = totalCount ? Math.round((dCount / totalCount) * 100) : 0;
    const tPct = totalCount ? Math.round((tCount / totalCount) * 100) : 0;

    const pctBar = el("div","ra-trend-pct");
    const leftPct = el("div","ra-trend-side is-d");
    leftPct.append(el("strong","",tr("DRAGON WINS")),el("b","",dPct + "%"));
    const bolt = el("span","ra-trend-bolt","⚡");
    const rightPct = el("div","ra-trend-side is-t");
    rightPct.append(el("b","",tPct + "%"),el("strong","",tr("TIGER WINS")));
    pctBar.append(leftPct,bolt,rightPct);

    const trendStrip = el("div","ra-trend-strip");
    for (let idx = 0; idx < 20; idx++) {
      if (idx < sample.length) {
        const v = sample[idx];
        trendStrip.append(el("b","ra-trend-chip ra-t" + v,v === 1 ? "TIE" : symbols[v]));
      } else {
        trendStrip.append(el("b","ra-trend-chip is-empty",""));
      }
    }

    const routineHead = el("div","ra-trend-sub");
    routineHead.append(el("span","",""),el("b","","♦ " + tr("Play routines") + " ♦"),el("span","",""));

    const grid = el("div","ra-trend-grid");
    const cols = buildTrendColumns(history);
    for (let c = 0; c < 20; c++) {
      const colData = cols[c] || [];
      for (let r = 0; r < 6; r++) {
        const cell = el("div","ra-trend-cell");
        if (r < colData.length) {
          const v = colData[r];
          cell.append(el("b","ra-trend-chip ra-t" + v,v === 1 ? "TIE" : symbols[v]));
        }
        grid.append(cell);
      }
    }

    const bodyBox = el("div","ra-trend-body");
    bodyBox.append(pctBar,trendStrip,routineHead,grid);
    popup.append(head,bodyBox);
    hubScreen.append(popup);
    popup.addEventListener("close",() => popup.remove(),{once:true});
    popup.showModal();
  });
  strip.append(recent,trend);
  const lanes = el("div","ra-lanes");
  const laneTotals = [];
  const betBadges = [];
  const picks = labels.map((label,i) => {
    const pick = button("",() => placeBet(i));
    pick.className = "ra-lane ra-lane-" + i;
    const laneTot = el("b","ra-lane-total","");
    laneTot.hidden = true;
    laneTotals.push(laneTot);
    const betSum = el("b","ra-bet-sum","");
    betSum.hidden = true;
    betBadges.push(betSum);
    pick.append(el("strong","",tr(label)),laneTot,betSum,el("span","ra-picks"));
    lanes.append(pick);
    return pick;
  });
  table.append(strip,lanes);
  body.append(left,table,right);
  const footer = el("footer","ra-foot");
  const avatar = el("span","avatar-sprite ra-avatar");
  applyAvatar(avatar);
  const total = el("strong","");
  total.id = "dt-wallet-balance";
  const message = el("span","ra-message");
  message.setAttribute("aria-live","polite");
  const next = button(tr("Next pair"),deal);
  next.hidden = true;
  footer.append(avatar,el("b","",profile?.name || tr("Player")),total,message,next);
  const stage = el("section","ra-stage");
  const home = button("",closeHubScreen);
  home.className = "ra-home";
  home.setAttribute("aria-label",tr("Return to lobby"));
  const help = button("",() => {
    const popup = el("dialog","ra-popup");
    popup.append(el("h2","",tr("Dragon Tiger")),el("p","",tr("Dragon vs Tiger: pick Dragon (2x), Tiger (2x), or Tie (9x). Higher card wins!")),button(tr("Close"),() => popup.close()));
    stage.append(popup);
    popup.addEventListener("close",() => popup.remove(),{once:true});
    popup.showModal();
  });
  help.className = "ra-info";
  help.setAttribute("aria-label",tr("Rules"));
  const menu = button("",openGameSettings);
  menu.className = "ra-menu";
  menu.setAttribute("aria-label",tr("Settings"));
  function openGameSettings() {
    const popup = el("dialog","ra-popup ra-settings-popup");
    const head = el("div","ra-trend-head");
    const closeX = button("✕",() => popup.close());
    closeX.className = "ra-trend-close";
    closeX.setAttribute("aria-label",tr("Close"));
    head.append(el("h2","",tr("Settings")),closeX);
    const rowsWrap = el("div","ra-settings-body");
    function makeToggleRow(title, icon, isOn, onToggle) {
      const row = el("div","ra-set-row");
      const label = el("strong","",icon + " " + tr(title));
      const group = el("div","ra-set-btns");
      const onBtn = button(tr("On"),() => { onToggle(true); refresh(); });
      const offBtn = button(tr("Off"),() => { onToggle(false); refresh(); });
      function refresh() {
        const active = isOn();
        onBtn.classList.toggle("active",active);
        offBtn.classList.toggle("active",!active);
      }
      refresh();
      group.append(onBtn,offBtn);
      row.append(label,group);
      return row;
    }
    rowsWrap.append(
      makeToggleRow("Sound","🔊",() => soundVolume > 0,on => {
        soundVolume = on ? 45 : 0;
        store("codexmaster-sound",soundVolume);
        if (!on) {
          try { window.CodexTts?.stop?.(); } catch {}
          try { window.speechSynthesis?.cancel?.(); } catch {}
        } else {
          playTone(480,soundVolume,0.09);
        }
      }),
      makeToggleRow("Music","♫",() => musicVolume > 0,on => {
        musicVolume = on ? 60 : 0;
        store("codexmaster-music",musicVolume);
        syncMusic();
      })
    );
    popup.append(head,rowsWrap);
    hubScreen.append(popup);
    popup.addEventListener("close",() => popup.remove(),{once:true});
    popup.showModal();
  }
  const milestones = el("div","ra-milestones");
  const thresholds = [50,100,500,1000,2000,5000];
  let selected = 0;
  const coinCenters = [41.7,50.7,59.9,69.1,78.2,87.4];
  const tokens = thresholds.map((value,index) => {
    const coin = button("",() => {
      selected = index;
      tokens.forEach((token,i) => token.setAttribute("aria-pressed",String(i === selected)));
    });
    coin.style.left = coinCenters[index] + "%";
    coin.setAttribute("aria-label",tr("Rs {0}",value));
    coin.setAttribute("aria-pressed",String(index === selected));
    milestones.append(coin);
    return coin;
  });
  function animateChoice(choice, chipIndex = selected, origin = null) {
    const flown = stage.querySelectorAll(".ra-medal-flight");
    if (flown.length >= 30) flown[0].remove();
    const token = el("span","ra-medal-flight");
    // Crop the actual illustrated medal from the same stage artwork.
    const diameter = 7.3;
    token.style.backgroundPosition = ((coinCenters[chipIndex] - diameter/2) / (100-diameter)*100) + "% 98.1%";
    const target = [27,50.8,74][choice] + (Math.random() - 0.5) * 6;
    const targetTop = 58 + (Math.random() - 0.5) * 8;
    token.style.left = target + "%";
    token.style.top = targetTop + "%";
    stage.append(token);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fromX = origin ? origin.x : coinCenters[chipIndex];
      const fromY = origin ? origin.y : 90.5;
      const dx = (fromX - target) * stage.clientWidth / 100;
      const dy = ((fromY / 100) - (targetTop / 100)) * stage.clientHeight;
      const anim = token.animate([
        {transform:"translate(-50%,-50%) translate("+dx+"px,"+dy+"px) scale(1.15)"},
        {transform:"translate(-50%,-50%) translate("+dx*0.45+"px,"+(dy*0.35 - 0.06*stage.clientHeight)+"px) scale(1.12)",offset:0.55},
        {transform:"translate(-50%,-50%) scale(1)"}
      ],{duration:480,easing:"ease-in-out"});
      anim.onfinish = () => { if (alive) playCoinDrop(); };
      return;
    }
    after(() => playCoinDrop(), 120);
  }
  const seatGains = names.map((_,i) => {
    const gain = el("div","ra-seat-gain ra-gain-" + i);
    gain.hidden = true;
    return gain;
  });
  const winBanner = el("div","ra-win-banner");
  const winCrown = el("span","ra-win-crown","♛ " + tr("GRAND VICTORY") + " ♛");
  const winTitle = el("strong","",tr("YOU WIN"));
  const winSub = el("small","");
  winBanner.append(winCrown,winTitle,winSub);
  winBanner.hidden = true;
  stage.append(header,body,footer,home,help,menu,milestones,...seatGains,winBanner);
  hubScreen.append(stage);
  function showStatus(text) {
    message.textContent = text;
  }
  function updateLaneBets() {
    laneTotals.forEach((totEl,i) => {
      if (totalLaneBets[i] > 0) {
        totEl.textContent = tr("Rs {0}", totalLaneBets[i].toLocaleString());
        totEl.hidden = false;
      } else {
        totEl.hidden = true;
      }
    });
    betBadges.forEach((badge,i) => {
      if (bets[i] > 0) {
        badge.textContent = tr("You") + ": " + tr("Rs {0}", bets[i].toLocaleString());
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    });
  }
  function renderScores() {
    renderPoints();
    botLabels.forEach((lbl,i) => { lbl.textContent = tr("Rs {0}", playerBalances[i].toLocaleString()); });
    recent.replaceChildren(...history.slice(-15).map(n => el("b","ra-mark ra-lane-" + n,symbols[n])));
  }
  function flipCard(card, src, alt) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card.alt = alt;
      card.src = src;
      return;
    }
    const closeAnim = card.animate([{transform:"scaleX(1)"},{transform:"scaleX(0)"}],{duration:160,easing:"ease-in"});
    closeAnim.onfinish = () => {
      card.alt = alt;
      card.src = src;
      card.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:180,easing:"ease-out"});
    };
  }
  function lockAndResolve() {
    clearRoundTimers();
    phase = "locked";
    picks.forEach(p => { p.disabled = true; });
    stage.classList.add("ra-locked");
    showStatus(tr("Bet Locked"));
    after(() => {
      const c = drawnCards[0];
      flipCard(cards[0],"cards/" + c.rank + "_of_" + c.suitName + ".svg",c.rank + " of " + c.suitName);
      playTone(520, soundVolume, 0.08);
      const pts = drawnRanks[0] + 1;
      speakDealer("Dragon " + pts + (pts === 1 ? " point" : " points"), true);
    }, 550);
    after(() => {
      const c = drawnCards[1];
      flipCard(cards[1],"cards/" + c.rank + "_of_" + c.suitName + ".svg",c.rank + " of " + c.suitName);
      playTone(600, soundVolume, 0.08);
      const pts = drawnRanks[1] + 1;
      speakDealer("Tiger " + pts + (pts === 1 ? " point" : " points"), false);
    }, 1700);
    after(() => {
      phase = "result";
      const totalStaked = bets[0] + bets[1] + bets[2];
      const mult = answer === 1 ? 9 : 2;
      const payout = bets[answer] * mult;
      if (payout > 0) {
        wallet.cash += payout;
        saveWallet();
        points += payout;
      }
      names.forEach((_,i) => {
        const seatWin = playerBets[i][answer] * mult;
        if (seatWin > 0) {
          playerBalances[i] += seatWin;
          seatGains[i].textContent = "+₹" + seatWin.toLocaleString();
          seatGains[i].hidden = false;
        }
      });
      history.push(answer);
      history = history.slice(-30);
      try { localStorage.setItem(storageKey,JSON.stringify({points,history})); } catch {}
      renderScores();
      speakDealer(answer === 0 ? "Dragon win" : answer === 2 ? "Tiger win" : "Tie", false);
      if (payout > 0) {
        stage.classList.add("ra-win");
        winTitle.textContent = tr("YOU WIN");
        winSub.textContent = "+" + tr("Rs {0}", payout.toLocaleString());
        winBanner.hidden = false;
        showStatus(tr("YOU WIN") + " · +" + tr("Rs {0}", payout.toLocaleString()));
        playTone(880, soundVolume, 0.14);
      } else if (totalStaked > 0) {
        showStatus(tr(labels[answer]) + " · -" + tr("Rs {0}", totalStaked.toLocaleString()));
      } else {
        showStatus(tr(labels[answer]));
      }
      after(deal, 2800);
    }, 2800);
  }
  function deal() {
    clearRoundTimers();
    roundNum += 1;
    const deck = shuffle(Array.from({length:52},(_,i) => i));
    drawnRanks = deck.slice(0,2).map(id => id % 13);
    answer = drawnRanks[0] > drawnRanks[1] ? 0 : drawnRanks[0] === drawnRanks[1] ? 1 : 2;
    drawnCards = deck.slice(0,2).map((cardId,i) => ({
      rank: ["ace","2","3","4","5","6","7","8","9","10","jack","queen","king"][drawnRanks[i]],
      suitName: ["spades","hearts","diamonds","clubs"][Math.floor(cardId / 13)]
    }));
    cards.forEach(card => {
      card.alt = tr("Hidden card");
      card.src = cardBackSvg;
    });
    stage.querySelectorAll(".ra-medal-flight").forEach(node => node.remove());
    stage.classList.remove("ra-locked","ra-win");
    winBanner.hidden = true;
    seatGains.forEach(g => { g.hidden = true; });
    if (roundNum > 1) {
      const rotateCount = 1 + Math.floor(Math.random() * 2);
      const seatOrder = shuffle([0, 1, 2, 3, 4]).slice(0, rotateCount);
      names.forEach((_,i) => {
        if (playerBalances[i] < 50 || seatOrder.includes(i)) {
          rotateSeat(i);
        }
      });
    } else {
      names.forEach((_,i) => {
        if (playerBalances[i] < 50) rotateSeat(i);
      });
    }
    bets = [0, 0, 0];
    totalLaneBets = [0, 0, 0];
    playerBets = names.map(() => [0, 0, 0]);
    phase = "betting";
    seconds = 12;
    next.hidden = true;
    picks.forEach(p => { p.disabled = false; p.lastChild.replaceChildren(); });
    updateLaneBets();
    renderScores();
    showStatus(tr("Betting {0}s", seconds));
    names.forEach((_,i) => {
      const throwsCount = 1 + Math.floor(Math.random() * 2);
      const lane = Math.random() < 0.88 ? (Math.random() < 0.5 ? 0 : 2) : 1;
      for (let t = 0; t < throwsCount; t++) {
        after(() => {
          if (phase !== "betting") return;
          const affordable = thresholds.map((v,idx) => [v,idx]).filter(([v]) => v <= Math.min(2000, playerBalances[i]));
          if (!affordable.length) return;
          const [chipVal, chipIdx] = affordable[Math.floor(Math.random() * Math.min(affordable.length, 3))];
          playerBalances[i] -= chipVal;
          playerBets[i][lane] += chipVal;
          totalLaneBets[lane] += chipVal;
          renderScores();
          updateLaneBets();
          animateChoice(lane, chipIdx, seatCoords[i]);
        }, 550 + i * 500 + t * 2300 + Math.floor(Math.random() * 450));
      }
    });
    roundInterval = setInterval(() => {
      if (!alive || phase !== "betting") return;
      seconds -= 1;
      if (seconds <= 0) {
        lockAndResolve();
      } else if (!noticeTimer) {
        showStatus(tr("Betting {0}s", seconds));
      }
    }, 1000);
  }
  function placeBet(choice) {
    if (phase !== "betting") {
      showStatus(tr("Bet Locked"));
      return;
    }
    const stake = thresholds[selected];
    if (totalRs() < stake) {
      showStatus(tr("Insufficient balance"));
      clearTimeout(noticeTimer);
      noticeTimer = after(() => {
        noticeTimer = 0;
        if (phase === "betting") showStatus(tr("Betting {0}s", seconds));
      }, 1100);
      return;
    }
    wallet.cash -= stake;
    saveWallet();
    bets[choice] += stake;
    totalLaneBets[choice] += stake;
    renderPoints();
    updateLaneBets();
    animateChoice(choice, selected);
  }
  deal();
}

function openReferScreen(initialTab = "earn") {
  stopCountdown();
  if (drawer.open) drawer.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-refer";
  let currentTab = initialTab;
  const tabs = [
    ["earn", tr("Earn Money")],
    ["cash", tr("My Cash")],
    ["upgrade", tr("Upgrade Reward")],
    ["gullak", tr("Gullak")],
    ["ranking", tr("Ranking")],
    ["tutorials", tr("Tutorials")],
    ["tc", tr("T&C")],
  ];

  const bar = el("div", "hub-bar");
  const backBtn = button("↩", closeHubScreen);
  backBtn.className = "hub-back";
  const left = el("div", "hub-bar-left");
  left.append(backBtn, el("strong", "", tr("Refer & Earn")));
  const right = el("div", "hub-bar-right");
  const balChip = el("span", "hub-pill", `🪙 ₹${totalRs()}`);
  const wdBtn = button(tr("Withdraw"), () => openWithdrawScreen(() => openReferScreen(currentTab)));
  wdBtn.className = "hub-pill";
  right.append(balChip, wdBtn);
  bar.append(left, right);

  const layout = el("div", "refer-layout");
  const nav = el("nav", "refer-nav");
  const main = el("div", "refer-main");
  const inviteLink = `https://codexmaster.club/invite/${profile?.id || "CLUB"}`;

  function renderTab() {
    stopCountdown();
    balChip.textContent = `🪙 ₹${totalRs()}`;
    nav.replaceChildren(...tabs.map(([id, label]) => {
      const b = button(label, () => { currentTab = id; renderTab(); });
      if (id === currentTab) b.className = "active";
      return b;
    }));
    main.replaceChildren();
    const statusLine = el("p", "hub-status");

    if (currentTab === "earn") {
      const hero = el("div", "refer-hero");
      const stats = el("div", "refer-stats");
      stats.append(
        (() => { const b = el("div", "refer-box"); b.append(el("strong", "", tr("Earn ₹20")), el("small", "", tr("Friends Install"))); return b; })(),
        (() => { const b = el("div", "refer-box"); b.append(el("strong", "", tr("Earn Up To 30%")), el("small", "", tr("Friends' Recharge Amount"))); return b; })()
      );
      hero.append(el("h2", "", tr("You Can Earn ₹3200 Within One Week")), stats);
      const strip = el("div", "share-strip");
      const copyBtn = button(tr("Copy"), () => {
        navigator.clipboard?.writeText(inviteLink).catch(() => {});
        wallet.freeTaskDone.invite = true;
        wallet.invites += 1;
        saveWallet();
        statusLine.textContent = tr("Invite link copied!");
      });
      copyBtn.className = "primary";
      const shareBtns = ["WhatsApp", "Facebook", "Telegram", "Instagram"].map(name => button(name, () => {
        wallet.freeTaskDone.invite = true;
        wallet.invites += 1;
        saveWallet();
        statusLine.textContent = tr("Shared invite via {0}!", name);
      }));
      const chestBtn = button("🧰 " + tr("Newcomer Rewards ₹25"), openNewcomerModal);
      chestBtn.className = "btn-green";
      strip.append(el("strong", "", tr("EARN CASH")), el("code", "", inviteLink), copyBtn, ...shareBtns);
      main.append(hero, strip, chestBtn, statusLine);
    } else if (currentTab === "cash") {
      const card = el("div", "refer-box");
      const goWd = button(tr("Withdraw"), () => openWithdrawScreen(() => openReferScreen("cash")));
      goWd.className = "btn-green";
      card.append(
        el("h2", "", tr("My Cash")),
        el("p", "", tr("Referral earnings: ₹{0}", wallet.referCash)),
        el("p", "", tr("Total invites shared: {0}", wallet.invites)),
        el("p", "", tr("Withdrawable Balance: ₹{0}", totalRs())),
        goWd
      );
      main.append(card);
    } else if (currentTab === "upgrade") {
      const card = el("div", "refer-box");
      const timerLine = el("small", "", "");
      const tick = () => { timerLine.textContent = `${tr("The rewards end in")} 4d ${formatDuration(12 * 3600000)}`; };
      tick();
      const waBtn = button(tr("WhatsApp"), () => {
        wallet.freeTaskDone.invite = true;
        wallet.invites += 1;
        saveWallet();
        statusLine.textContent = tr("Upgrade invite shared on WhatsApp!");
      });
      waBtn.className = "btn-green";
      card.append(
        el("h2", "", tr("Total Rewards ₹56,150")),
        el("p", "", tr("BRONZE 1 → BRONZE 2 · {0}/500 · Next Chest ₹100", wallet.xp)),
        el("p", "", tr("Tiers: ₹900 · ₹1,250 · ₹4,000 · ₹50,000")),
        waBtn,
        timerLine,
        statusLine
      );
      main.append(card);
    } else if (currentTab === "gullak") {
      const gullakAmt = () => Math.max(0, Math.floor((Date.now() - wallet.gullakStartedAt) / 3600000));
      const box = el("div", "gullak-card");
      const amtPill = el("div", "gullak-amount", `₹${gullakAmt()}`);
      const breakBtn = button(tr("BREAK GULLAK"), () => {
        const amt = gullakAmt();
        if (amt < 10) {
          statusLine.textContent = tr("Collect at least ₹10 in Gullak (earns ₹1/hour automatically). Current: ₹{0}", amt);
          return;
        }
        wallet.cash += amt;
        wallet.gullakStartedAt = Date.now();
        saveWallet();
        renderPoints();
        balChip.textContent = `🪙 ₹${totalRs()}`;
        amtPill.textContent = "₹0";
        statusLine.textContent = tr("Gullak broken! ₹{0} added to cash.", amt);
      });
      breakBtn.className = "primary";
      const invBtn = button(tr("INVITE"), () => { currentTab = "earn"; renderTab(); });
      invBtn.className = "btn-blue";
      box.append(
        el("div", "gullak-pot", "🏺"),
        amtPill,
        breakBtn,
        el("strong", "", tr("What is Gullak?")),
        el("p", "", tr("Gullak helps you earn ₹1 per hour automatically. Break it once ₹10 is collected.")),
        invBtn,
        statusLine
      );
      main.append(box);
    } else if (currentTab === "ranking") {
      const card = el("div", "refer-box");
      const table = el("table", "rank-table");
      table.innerHTML = "";
      const head = el("tr", "");
      head.append(el("th", "", tr("Top 100")), el("th", "", tr("Promoter")), el("th", "", tr("Commission")));
      table.append(head);
      const rows = [
        [tr("100+"), tr("PLAYER (ME)"), `₹${wallet.referCash}`, true],
        ["1", "G****T", "₹119,037", false],
        ["2", "G****T", "₹82,047", false],
        ["3", "G****T", "₹72,918", false],
        ["4", "G****T", "₹63,034", false],
        ["5", "G****T", "₹60,913", false],
        ["6", "P****R", "₹57,860", false],
      ];
      for (const [rank, name, comm, isMe] of rows) {
        const trEl = el("tr", isMe ? "me" : "");
        trEl.append(el("td", "", rank), el("td", "", name), el("td", "", comm));
        table.append(trEl);
      }
      card.append(el("h2", "", tr("Daily Ranking")), table);
      main.append(card);
    } else if (currentTab === "tutorials") {
      for (const [title, desc, views] of [
        [tr("Strategy for Beginners"), tr("Target: invite as many friends as possible to download and play games"), "15,222,878"],
        [tr("Strategy for Advanced Promoters"), tr("Target: build your own club group and develop more affiliates"), "1,905,917"]
      ]) {
        const card = el("div", "refer-box");
        card.append(el("strong", "", title), el("p", "", desc), el("small", "", `👁 ${views}`));
        main.append(card);
      }
    } else if (currentTab === "tc") {
      const faqs = [
        [tr("How to earn commission?"), tr("Invite your friends to download the App; you can earn commission from invitations and activity.")],
        [tr("How to invite your friends?"), tr("Copy your invite link in Earn Money and share it via WhatsApp, Telegram, Facebook, or Instagram.")],
        [tr("What's the purpose of divisions?"), tr("Higher divisions unlock larger tier rewards from Bronze up to Diamond.")],
        [tr("How to upgrade your division?"), tr("Earn experience points as your referrals join and play in the club.")],
        [tr("How to develop your referrals into affiliates?"), tr("Help your invited players share their own invite links with friends.")],
        [tr("How to get commission from your affiliates?"), tr("Affiliate activity automatically counts toward your daily ranking and cash rewards.")],
      ];
      const answer = el("div", "refer-box");
      const faqGrid = el("div", "faq-grid");
      let activeIdx = 0;
      function renderFaq() {
        const [q, a] = faqs[activeIdx];
        answer.replaceChildren(el("h2", "", q), el("p", "", a));
        faqGrid.replaceChildren(...faqs.map(([label], idx) => {
          const b = button(label, () => { activeIdx = idx; renderFaq(); });
          if (idx === activeIdx) b.className = "active";
          return b;
        }));
      }
      renderFaq();
      main.append(faqGrid, answer);
    }
  }

  renderTab();
  layout.append(nav, main);
  hubScreen.replaceChildren(bar, layout);
  hubScreen.hidden = false;
}

function openVipGiftModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const grid = el("div", "vip-cards");
    const items = [
      ["daily", tr("Daily Bonus"), 5, 24 * 3600000],
      ["weekly", tr("Weekly Bonus"), 10, 7 * 24 * 3600000],
      ["monthly", tr("Monthly Bonus"), 100, 30 * 24 * 3600000],
    ];
    function renderCards() {
      grid.replaceChildren(...items.map(([key, title, cap, cd]) => {
        const box = el("div", "vip-box");
        const last = wallet.vipClaimed[key] || 0;
        const leftMs = (last + cd) - Date.now();
        const ready = leftMs <= 0;
        const btn = button(ready ? tr("Claim") : formatDuration(leftMs), () => {
          if (leftMs > 0) return;
          wallet.vipClaimed[key] = Date.now();
          wallet.cash += cap;
          saveWallet();
          renderPoints();
          statusLine.textContent = tr("Claimed ₹{0} {1}!", cap, title);
          renderCards();
        });
        btn.className = ready ? "btn-green" : "";
        btn.disabled = !ready;
        box.append(el("strong", "", title), el("small", "", tr("Up to ₹{0}", cap)), el("div", "vip-have", `₹${cap}`), btn);
        return box;
      }));
    }
    renderCards();
    countdownTimer = setInterval(renderCards, 1000);
    card.append(
      el("div", "promo-badge", tr("VIP Gift")),
      el("p", "promo-lead", tr("Play more to earn bigger bonuses")),
      grid,
      statusLine
    );
  });
}

function openSpinWheelModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const prizes = [1, 2, 5, 10, 15, 20, 50, 3];
    let angle = 0;
    let spinning = false;
    const layout = el("div", "spin-layout");
    const stats = el("div", "spin-stats");
    const progText = el("strong", "", "");
    const leftText = el("small", "", "");
    const chestBtn = button("🧰 " + tr("Mystery Chest"), () => { featureModal.close(); openFreeBonusModal(); });
    chestBtn.className = "btn-blue";
    const shareBtn = button("💬 " + tr("Share to Friends"), () => {
      wallet.spinsLeft += 1;
      wallet.freeTaskDone.invite = true;
      wallet.invites += 1;
      saveWallet();
      syncSpin();
      statusLine.textContent = tr("Share Successful! You got 1 extra spin.");
    });
    shareBtn.className = "btn-green";
    stats.append(progText, leftText, chestBtn, shareBtn);

    const wheelWrap = el("div", "spin-wheel-wrap");
    const wheel = el("div", "spin-wheel");
    const spinBtn = button(tr("SPIN"), () => {
      if (spinning) return;
      if (wallet.spinsLeft <= 0) {
        statusLine.textContent = tr("No spins left. Share with friends to get 1 extra spin!");
        return;
      }
      spinning = true;
      wallet.spinsLeft -= 1;
      const idx = Math.floor(Math.random() * prizes.length);
      const reward = prizes[idx];
      angle += 1080 + idx * 45;
      wheel.style.transform = `rotate(${angle}deg)`;
      setTimeout(() => {
        spinning = false;
        wallet.cash += reward;
        wallet.spinEarned = Math.min(720, (wallet.spinEarned || 70) + reward);
        saveWallet();
        renderPoints();
        syncSpin();
        playTone(880, soundVolume, 0.14);
        statusLine.textContent = tr("You won ₹{0}!", reward);
      }, 2650);
    });
    spinBtn.className = "spin-center";
    wheelWrap.append(el("div", "spin-pointer", "▼"), wheel, spinBtn);

    function syncSpin() {
      progText.textContent = `${wallet.spinEarned || 70}/720 · ${tr("Withdrawable ₹20")}`;
      leftText.textContent = tr("Spins Left: {0}", wallet.spinsLeft);
    }
    syncSpin();
    layout.append(stats, wheelWrap);
    card.append(el("div", "promo-badge", tr("Free Cash")), layout, statusLine);
  });
}

function openSupportModal() {
  openPromoModal(card => {
    const answerBox = el("p", "promo-lead", tr("Select a topic for quick help."));
    const grid = el("div", "support-grid");
    const topics = [
      [tr("Recharge Help"), tr("Tap Add or ADD RS to pick an amount and payment method. Orders record instantly in Deposit History.")],
      [tr("Withdraw Help"), tr("Verify KYC once with mobile, name, and email, then submit withdrawals in Withdraw.")],
      [tr("Bonus Help"), tr("Bonus converts 10% on game losses into withdrawable Cash inside the Bonus screen.")],
      [tr("Invite Friends"), tr("Open Refer & Earn to copy your invite link and unlock Newcomer Rewards.")],
      [tr("Daily Reward"), tr("Open 7-Daily on the left rail every 24 hours to spin and claim daily Rs.")],
      [tr("Cards"), tr("Tap Dragon Tiger or Card Challenge (Jackpot 3Patti) to play with the full 52-card deck.")],
      [tr("ID Help"), tr("Tap your profile avatar in the top-left to view your ID, edit name, or switch accounts.")],
      [tr("Others Help"), tr("Official club support link: raj.lvgames.shop")],
    ];
    for (const [label, copy] of topics) {
      grid.append(button(label, () => { answerBox.textContent = copy; }));
    }
    card.append(el("div", "promo-badge", tr("Help & Support")), grid, answerBox);
  });
}

function openEmailModal() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    let filter = "all";
    const topRow = el("div", "hub-bar-left");
    const filterSel = node("select", "");
    filterSel.append(new Option(tr("All"), "all"), new Option(tr("Unread"), "unread"));
    filterSel.onchange = () => { filter = filterSel.value; renderList(); };
    const list = el("div", "email-list");
    const claimBtn = button("", () => {
      let claimed = 0;
      wallet.emails.forEach(m => {
        if (!m.read) { claimed += m.bonus || 0; m.read = true; }
      });
      if (claimed > 0) { wallet.cash += claimed; renderPoints(); }
      saveWallet();
      renderList();
      statusLine.textContent = claimed > 0 ? tr("Claimed ₹{0} from emails!", claimed) : tr("All messages marked as read.");
    });
    claimBtn.className = "btn-green";
    function renderList() {
      const items = wallet.emails.filter(m => filter === "all" || !m.read);
      const unreadCount = wallet.emails.filter(m => !m.read).length;
      claimBtn.textContent = tr("Claim & Read All ({0})", unreadCount);
      list.replaceChildren(...(items.length ? items.map(m => {
        const row = el("div", "email-row" + (m.read ? "" : " unread"));
        row.append(el("strong", "", m.title), el("small", "", m.body));
        return row;
      }) : [el("p", "", tr("No messages."))]));
    }
    renderList();
    topRow.append(filterSel, claimBtn);
    card.append(el("div", "promo-badge", tr("EMAIL")), topRow, list, statusLine);
  });
}

function openActivityModal(initialTab = "vip") {
  stopCountdown();
  hubCleanup();
  hubCleanup = () => {};
  if (drawer.open) drawer.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-refer";
  let currentTab = initialTab;
  const tabs = [
    ["vip", tr("VIP-PAY GIFT")],
    ["promo", tr("Promo Code")],
    ["invite", tr("Invite Friends")],
    ["site", tr("Official site")],
    ["ideas", tr("Game ideas")],
  ];
  const bar = el("div", "hub-bar");
  const backBtn = button("❮", closeHubScreen);
  backBtn.className = "hub-back";
  const left = el("div", "hub-bar-left");
  left.append(backBtn, el("strong", "", tr("Activity")));
  bar.append(left, el("div", "hub-bar-right"));

  const layout = el("div", "refer-layout");
  const nav = el("nav", "refer-nav");
  const main = el("div", "refer-main");

  function renderTab() {
    nav.replaceChildren(...tabs.map(([id, label]) => {
      const b = button(label, () => { currentTab = id; renderTab(); });
      if (id === currentTab) b.className = "active";
      return b;
    }));
    main.replaceChildren();
    const statusLine = el("p", "hub-status");

    if (currentTab === "vip") {
      const box = el("div", "refer-box");
      const btn = button(tr("UPI-VIP"), () => openAddCashScreen(500, () => openActivityModal("vip")));
      btn.className = "primary";
      box.append(
        el("h2", "", tr("UPI-VIP First Payment: Bonus ₹2000")),
        el("p", "", tr("Every Payment Extra 5% Chips · 100% Secure Local Top-Up")),
        btn
      );
      main.append(box);
    } else if (currentTab === "promo") {
      const box = el("div", "refer-box");
      const input = node("input", "");
      input.placeholder = tr("Enter promo code");
      const codes = { CODEX10: 10, BONUS25: 25, CLUB50: 50, VIP100: 100 };
      const claim = button(tr("Claim"), () => {
        const code = input.value.trim().toUpperCase();
        if (!codes[code]) { statusLine.textContent = tr("Try codes: CODEX10, BONUS25, CLUB50, VIP100"); return; }
        if (wallet.redeemedCodes.includes(code)) { statusLine.textContent = tr("Code already redeemed on this account."); return; }
        wallet.redeemedCodes.push(code);
        wallet.cash += codes[code];
        saveWallet();
        renderPoints();
        statusLine.textContent = tr("Redeemed {0}! ₹{1} added.", code, codes[code]);
      });
      claim.className = "btn-green";
      box.append(el("h2", "", tr("PROMO CODE · Redeem Your Rewards Now")), input, claim, el("small", "", tr("Available codes: CODEX10, BONUS25, CLUB50, VIP100")), statusLine);
      main.append(box);
    } else if (currentTab === "invite") {
      const box = el("div", "refer-box");
      const btn = button(tr("TO EARN"), () => openReferScreen("earn"));
      btn.className = "btn-green";
      box.append(el("h2", "", tr("EVERYDAY I GET ₹88000")), el("p", "", tr("Invite others to get unlimited cash rewards!")), btn);
      main.append(box);
    } else if (currentTab === "site") {
      const box = el("div", "refer-box");
      const copy = button(tr("Copy"), () => {
        navigator.clipboard?.writeText("https://www.codexmaster.com").catch(() => {});
        statusLine.textContent = tr("Invite link copied!");
      });
      copy.className = "primary";
      box.append(el("h2", "", tr("Official site")), el("p", "", "https://www.codexmaster.com"), copy, statusLine);
      main.append(box);
    } else if (currentTab === "ideas") {
      const box = el("div", "refer-box");
      const area = node("textarea", "");
      area.rows = 4;
      area.placeholder = tr("Enter your idea or suggestions...");
      const send = button(tr("Send ideas"), () => {
        if (!area.value.trim()) { statusLine.textContent = tr("Please write your suggestion first."); return; }
        area.value = "";
        if (!wallet.ideaRewarded) {
          wallet.ideaRewarded = true;
          wallet.cash += 5;
          saveWallet();
          renderPoints();
          statusLine.textContent = tr("Thank you! ₹5 feedback bonus added.");
        } else {
          statusLine.textContent = tr("Thank you! Your suggestion has been saved.");
        }
      });
      send.className = "btn-green";
      box.append(el("h2", "", tr("Game ideas")), el("p", "", tr("Please tell us your ideas and suggestions.")), area, send, statusLine);
      main.append(box);
    }
  }
  renderTab();
  layout.append(nav, main);
  hubScreen.replaceChildren(bar, layout);
  hubScreen.hidden = false;
}

function openJackpot3Patti() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-3patti";
  inGameMusic = true;
  syncMusic();

  const rankNames = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"];
  const suitNames = ["spades", "hearts", "diamonds", "clubs"];
  const cardSvgPath = (rIdx, sIdx) => `cards/${rankNames[rIdx]}_of_${suitNames[sIdx]}.svg`;
  const jpCardBackSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><rect width="100" height="140" rx="8" fill="#ffffff"/><rect x="6" y="6" width="88" height="128" rx="5" fill="#b91c1c"/><rect x="11" y="11" width="78" height="118" rx="3" fill="none" stroke="#fca5a5" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="50" cy="70" r="18" fill="#991b1b" stroke="#fde68a" stroke-width="2"/><text x="50" y="74" text-anchor="middle" fill="#fde68a" font-family="serif" font-weight="bold" font-size="13">GAME</text></svg>');
  const boxDefs = [
    ["SET", tr("SET"), tr("Jackpot 20%"), 0.2],
    ["PURE", tr("PURE SEQ"), "10X", 10],
    ["SEQ", tr("SEQ"), "6X", 6],
    ["COLOR", tr("COLOR"), "5X", 5],
    ["PAIR", tr("PAIR"), "4X", 4],
    ["HIGH", tr("HIGH CARD"), "3X", 3],
  ];
  const winnerNames = ["player_NgqKT", "player_zAbhT", "player_FuWal", "player_VFzKx", "player_H01xZ", "player_c1LvM", "player_EwkWR", "player_NSNXB"];
  let jackpot = 5000000;
  let seconds = 10;
  let phase = "betting";
  let selectedChip = 10;
  const jpHistory = ["PAIR", "HIGH", "PAIR", "HIGH", "PURE", "PAIR", "PURE", "PAIR", "SEQ", "PAIR", "PAIR"];
  const jackpotLogs = [
    { time: "11:46AM 02Dec", reward: 745692, cards: [{ r: 12, s: 0 }, { r: 12, s: 1 }, { r: 12, s: 2 }], name: "player_NgqKT", av: 3, bet: 460, get: 90268, winners: 92 },
    { time: "10:26AM 02Dec", reward: 721526, cards: [{ r: 8, s: 1 }, { r: 8, s: 0 }, { r: 8, s: 3 }], name: "player_zAbhT", av: 7, bet: 410, get: 82173, winners: 78 },
    { time: "07:59AM 02Dec", reward: 580452, cards: [{ r: 6, s: 2 }, { r: 6, s: 0 }, { r: 6, s: 1 }], name: "player_FuWal", av: 2, bet: 310, get: 81054, winners: 60 },
    { time: "07:34AM 02Dec", reward: 685260, cards: [{ r: 3, s: 0 }, { r: 3, s: 1 }, { r: 3, s: 3 }], name: "player_VFzKx", av: 9, bet: 290, get: 69516, winners: 64 },
    { time: "06:27AM 02Dec", reward: 755757, cards: [{ r: 7, s: 3 }, { r: 7, s: 0 }, { r: 7, s: 2 }], name: "player_H01xZ", av: 1, bet: 270, get: 115285, winners: 36 },
    { time: "02:39AM 02Dec", reward: 730494, cards: [{ r: 11, s: 1 }, { r: 11, s: 0 }, { r: 11, s: 3 }], name: "player_c1LvM", av: 5, bet: 370, get: 135820, winners: 40 }
  ];
  let bigWinner = { name: "player_Ngq...", cash: 90268, av: 3 };
  const myBets = { SET: 0, PURE: 0, SEQ: 0, COLOR: 0, PAIR: 0, HIGH: 0 };
  const totBets = { SET: 0, PURE: 0, SEQ: 0, COLOR: 0, PAIR: 0, HIGH: 0 };

  const timers = [];
  const intervals = [];
  let alive = true;
  const addTimer = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
  const addInterval = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); intervals.push(id); return id; };
  hubCleanup = () => { alive = false; timers.forEach(clearTimeout); intervals.forEach(clearInterval); };

  const cabinet = el("div", "jp-cabinet");
  const closeX = button("✕", closeHubScreen);
  closeX.className = "jp-close-x";
  closeX.setAttribute("aria-label", tr("Close"));

  // Top 3-column showcase
  const topGrid = el("div", "jp-top-grid");

  // Left: JACKPOT
  const jpCard = el("div", "jp-panel jp-panel-left");
  const jpHead = el("div", "jp-panel-head");
  const jpHistBtn = button("▤", openJackpotRecords);
  jpHistBtn.className = "jp-mini-icon";
  jpHistBtn.setAttribute("aria-label", tr("History"));
  jpHead.append(el("span", "", tr("JACKPOT")), jpHistBtn);
  const jpAmountEl = el("div", "jp-jackpot-val", `₹${jackpot.toLocaleString("en-IN").replace(/,/g, "")}`);
  jpCard.append(jpHead, jpAmountEl);

  // Center: Status/Timer + 3 cards
  const centerCard = el("div", "jp-panel jp-panel-center");
  const centerStatus = el("div", "jp-center-status", `${tr("Betting")} 10s`);
  const cardsStage = el("div", "jp-cards-stage");
  const cardsBox = el("div", "jp-cards");
  const cardNodes = [0, 1, 2].map(() => {
    const c = el("div", "dt-card");
    const back = el("div", "dt-face dt-back jp-card-back");
    const backImg = document.createElement("img");
    backImg.className = "dt-card-img";
    backImg.src = jpCardBackSvg;
    backImg.alt = tr("Hidden card");
    back.append(backImg);
    const front = el("div", "dt-face dt-front");
    const img = document.createElement("img");
    img.className = "dt-card-img";
    img.alt = "Card";
    front.append(img);
    c.append(back, front);
    cardsBox.append(c);
    return { c, img };
  });
  const betStopsRibbon = el("div", "jp-stops-ribbon", tr("Bet Stops"));
  betStopsRibbon.hidden = true;
  cardsStage.append(cardsBox, betStopsRibbon);
  centerCard.append(centerStatus, cardsStage);

  // Right: BIG WINNER
  const bwCard = el("div", "jp-panel jp-panel-right");
  const bwHead = el("div", "jp-panel-head");
  const bwHistBtn = button("🕒", openJackpotRecords);
  bwHistBtn.className = "jp-mini-icon";
  bwHistBtn.setAttribute("aria-label", tr("History"));
  bwHead.append(el("span", "", tr("BIG WINNER")), bwHistBtn);
  const bwBody = el("div", "jp-bw-body");
  const bwAv = el("span", "avatar-sprite jp-bw-av");
  applyAvatar(bwAv, { avatarIndex: bigWinner.av });
  const bwInfo = el("div", "jp-bw-info");
  const bwName = el("b", "", bigWinner.name);
  const bwCash = el("small", "", `₹${bigWinner.cash}`);
  bwInfo.append(bwName, bwCash);
  bwBody.append(bwAv, bwInfo);
  bwCard.append(bwHead, bwBody);

  topGrid.append(jpCard, centerCard, bwCard);

  // Middle history strip
  const histBar = el("div", "jp-strip-row");
  const histRow = el("div", "jp-history");
  const trendBtn = button("↗", openJackpotRecords);
  trendBtn.className = "jp-trend-btn";
  trendBtn.setAttribute("aria-label", tr("Trend"));
  histBar.append(histRow, trendBtn);

  function renderHist() {
    const items = jpHistory.slice(-11);
    histRow.replaceChildren(...items.map((t, idx) => {
      const wrap = el("span", "jp-tag-wrap");
      wrap.append(el("span", `jp-tag ${t}`, t));
      if (idx === items.length - 1) wrap.append(el("em", "jp-new-badge", tr("NEW")));
      return wrap;
    }));
  }

  // 6-column table
  const boxesGrid = el("div", "jp-boxes");
  const boxNodes = {};
  for (const [key, label, odds] of boxDefs) {
    const box = el("button", "jp-box");
    box.type = "button";
    const head = el("div", "jp-box-head", label);
    const totWrap = el("div", "jp-box-tot");
    const totEl = el("span", "", "0");
    const plusEl = el("em", "jp-box-plus", "");
    plusEl.hidden = true;
    totWrap.append(totEl, plusEl);
    const myEl = el("div", "jp-box-my", "0");
    const oddsEl = el("div", "jp-odds", odds);
    box.append(head, totWrap, myEl, oddsEl);
    box.onclick = () => placeJpBet(key);
    boxesGrid.append(box);
    boxNodes[key] = { box, totEl, plusEl, myEl };
  }

  // Bottom bar
  const bottom = el("div", "jp-bottom");
  const walletGroup = el("div", "jp-wallet-group");
  const coinIcon = el("span", "jp-coin-icon", "₹");
  const balEl = el("div", "jp-bal-pill", totalRs().toFixed(2));
  const addBtn = button(tr("ADD"), () => openAddCashScreen(500, openJackpot3Patti));
  addBtn.className = "jp-add-btn";
  const helpBtn = button("?", () => showToast(tr("Bet on the 3-card Teen Patti hand! Pair 4X, Color 5X, Seq 6X, Pure Seq 10X, Set Jackpot.")));
  helpBtn.className = "jp-help-btn";
  walletGroup.append(coinIcon, balEl, addBtn, helpBtn);

  const chipsDock = el("div", "jp-chips-dock");
  const chipBtns = {};
  for (const val of [10, 50, 100, 1000, 5000]) {
    const b = button(String(val), () => {
      selectedChip = val;
      Object.entries(chipBtns).forEach(([v, btn]) => btn.classList.toggle("selected", Number(v) === val));
    });
    b.className = `dt-chip-btn jp-chip c${val}` + (val === selectedChip ? " selected" : "");
    chipsDock.append(b);
    chipBtns[val] = b;
  }
  bottom.append(walletGroup, chipsDock);

  const toast = el("div", "dt-toast");
  toast.hidden = true;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    addTimer(() => { toast.hidden = true; }, 2200);
  }

  function openJackpotRecords() {
    const popup = el("dialog", "jp-records-modal");
    const head = el("div", "jp-rec-head");
    const titleWrap = el("div", "jp-rec-title");
    titleWrap.append(el("span", "jp-rec-coin", "₹"), el("strong", "", `${tr("JACKPOT")} : ${jackpot}`));
    const recClose = button("✕", () => popup.close());
    recClose.className = "jp-close-x jp-rec-close";
    head.append(titleWrap, recClose);

    const colHead = el("div", "jp-rec-cols");
    for (const h of [tr("Time"), tr("Rewards"), tr("Type"), tr("Big winner"), tr("Winners")]) {
      colHead.append(el("span", "", h));
    }

    const list = el("div", "jp-rec-list");
    for (const row of jackpotLogs) {
      const trRow = el("div", "jp-rec-row");
      const [t1, t2] = row.time.split(" ");
      const timeCol = el("div", "jp-rec-time");
      timeCol.append(el("span", "", t1), el("small", "", t2 || ""));
      const rewCol = el("div", "jp-rec-rew", `₹${row.reward}`);
      const typeCol = el("div", "jp-rec-cards");
      for (const c of row.cards) {
        const im = document.createElement("img");
        im.src = cardSvgPath(c.r, c.s);
        im.alt = "Card";
        typeCol.append(im);
      }
      const winCol = el("div", "jp-rec-winner");
      const av = el("span", "avatar-sprite jp-rec-av");
      applyAvatar(av, { avatarIndex: row.av });
      const txt = el("div", "jp-rec-wtxt");
      txt.append(el("b", "", row.name), el("small", "", `${tr("BET")}:₹${row.bet} ${tr("GET")}:₹${row.get}`));
      winCol.append(av, txt);
      const cntCol = el("div", "jp-rec-cnt", String(row.winners));
      trRow.append(timeCol, rewCol, typeCol, winCol, cntCol);
      list.append(trRow);
    }

    popup.append(head, colHead, list);
    cabinet.append(popup);
    popup.addEventListener("close", () => popup.remove(), { once: true });
    popup.showModal();
  }

  cabinet.append(closeX, topGrid, histBar, boxesGrid, bottom);
  hubScreen.replaceChildren(cabinet, toast);
  hubScreen.hidden = false;

  function syncJp() {
    balEl.textContent = totalRs().toFixed(2).replace(/\.00$/, "");
    renderPoints();
    jpAmountEl.textContent = `₹${jackpot}`;
    for (const [key] of boxDefs) {
      boxNodes[key].totEl.textContent = String(totBets[key]);
      boxNodes[key].myEl.textContent = String(myBets[key]);
    }
  }

  function showBoxPlus(key, delta) {
    const p = boxNodes[key].plusEl;
    p.textContent = `+${delta}`;
    p.hidden = false;
    p.style.animation = "none";
    void p.offsetWidth;
    p.style.animation = "";
    addTimer(() => { p.hidden = true; }, 700);
  }

  function placeJpBet(key) {
    if (phase !== "betting") { showToast(tr("Wait for the next round to bet.")); return; }
    if (totalRs() < selectedChip) { showToast(tr("Insufficient balance — choose a smaller chip or tap ADD.")); return; }
    wallet.cash -= selectedChip;
    myBets[key] += selectedChip;
    totBets[key] += selectedChip;
    saveWallet();
    syncJp();
    showBoxPlus(key, selectedChip);
    playCoinDrop();
  }

  function eval3Patti(cards) {
    const ranks = cards.map(c => c.r).sort((a, b) => a - b);
    const sameSuit = cards[0].s === cards[1].s && cards[1].s === cards[2].s;
    const isSet = ranks[0] === ranks[1] && ranks[1] === ranks[2];
    const isSeq = (ranks[0] + 1 === ranks[1] && ranks[1] + 1 === ranks[2]) || (ranks[0] === 0 && ranks[1] === 1 && ranks[2] === 12);
    if (isSet) return "SET";
    if (sameSuit && isSeq) return "PURE";
    if (isSeq) return "SEQ";
    if (sameSuit) return "COLOR";
    if (ranks[0] === ranks[1] || ranks[1] === ranks[2]) return "PAIR";
    return "HIGH";
  }

  function formatTimer(s) {
    return `${tr("Betting")} ${String(Math.max(0, s)).padStart(2, "0")}s`;
  }

  function startJpRound() {
    phase = "betting";
    seconds = 10;
    cabinet.classList.remove("is-reveal");
    centerCard.classList.remove("is-won");
    centerStatus.className = "jp-center-status";
    centerStatus.textContent = formatTimer(seconds);
    betStopsRibbon.hidden = true;
    for (const [k] of boxDefs) {
      myBets[k] = 0;
      totBets[k] = 120 + Math.floor(Math.random() * 90) * 10;
      boxNodes[k].box.classList.remove("winner");
      boxNodes[k].plusEl.hidden = true;
    }
    cardNodes.forEach(({ c }) => c.classList.remove("flipped", "win-glow"));
    syncJp();
  }

  function resolveJpRound() {
    phase = "reveal";
    cabinet.classList.add("is-reveal");
    centerStatus.textContent = formatTimer(0);
    betStopsRibbon.hidden = false;
    const deck = [];
    for (let r = 0; r < 13; r++) for (let s = 0; s < 4; s++) deck.push({ r, s });
    const picked = shuffle(deck).slice(0, 3);
    picked.forEach((c, i) => {
      cardNodes[i].img.src = cardSvgPath(c.r, c.s);
      addTimer(() => {
        betStopsRibbon.hidden = true;
        cardNodes[i].c.classList.add("flipped");
        playTone(520 + i * 70, soundVolume, 0.07);
      }, 650 + i * 280);
    });
    addTimer(() => {
      const outcome = eval3Patti(picked);
      jpHistory.push(outcome);
      renderHist();
      boxNodes[outcome].box.classList.add("winner");
      centerCard.classList.add("is-won");
      cardNodes.forEach(({ c }) => c.classList.add("win-glow"));
      const fullLabel = boxDefs.find(([k]) => k === outcome)?.[1] || outcome;
      centerStatus.className = `jp-center-status tag-${outcome}`;
      centerStatus.textContent = fullLabel;

      const mult = boxDefs.find(([k]) => k === outcome)?.[3] ?? 3;
      const bet = myBets[outcome];
      const win = outcome === "SET" && bet > 0 ? Math.max(bet * 20, 500) : bet * mult;
      if (win > 0) {
        wallet.cash += win;
        saveWallet();
        playTone(880, soundVolume, 0.16);
        showToast(`${tr("YOU WIN")} +₹${win.toLocaleString()}`);
      } else {
        const idx = Math.floor(Math.random() * winnerNames.length);
        const wName = winnerNames[idx];
        const wBet = [250, 320, 460, 520][Math.floor(Math.random() * 4)];
        const wGet = wBet * (mult >= 3 ? mult * 28 : 42);
        bigWinner = { name: wName.slice(0, 10) + "...", cash: wGet, av: idx % 12 };
        bwName.textContent = bigWinner.name;
        bwCash.textContent = `₹${bigWinner.cash}`;
        applyAvatar(bwAv, { avatarIndex: bigWinner.av });
      }
      if (outcome === "SET" || outcome === "PURE") {
        const now = new Date();
        const hh = now.getHours() % 12 || 12;
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ampm = now.getHours() >= 12 ? "PM" : "AM";
        jackpotLogs.unshift({
          time: `${String(hh).padStart(2, "0")}:${mm}${ampm} ${String(now.getDate()).padStart(2, "0")}Dec`,
          reward: Math.round(jackpot * 0.12),
          cards: picked,
          name: winnerNames[Math.floor(Math.random() * winnerNames.length)],
          av: bigWinner.av,
          bet: 460,
          get: bigWinner.cash,
          winners: 35 + Math.floor(Math.random() * 90)
        });
        if (jackpotLogs.length > 15) jackpotLogs.pop();
      }
      syncJp();
    }, 1850);
    addTimer(startJpRound, 4700);
  }

  addInterval(() => {
    if (phase !== "betting") return;
    jackpot += 50 + Math.floor(Math.random() * 140);
    for (const [k] of boxDefs) {
      if (Math.random() < 0.6) {
        const delta = [700, 1400, 2310, 4600, 10610][Math.floor(Math.random() * 5)];
        totBets[k] += delta;
        showBoxPlus(k, delta);
      }
    }
    syncJp();
  }, 950);

  addInterval(() => {
    if (phase !== "betting") return;
    seconds -= 1;
    centerStatus.textContent = formatTimer(seconds);
    if (seconds <= 0) resolveJpRound();
  }, 1000);

  renderHist();
  startJpRound();
}

function openHorseRacingArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-horseracing";
  inGameMusic = true;

  const HR_HORSES = [
    { num: 1, name: "Black Storm", coat: "#1f2228", shade: "#0f1115", mane: "#08090b", silk: "#22c55e", silkDark: "#15803d", baseOdds: 6.8, cls: "hr-c1", head: "hr_assets/hr_head_1.png" },
    { num: 2, name: "Golden Bolt", coat: "#6e3828", shade: "#472116", mane: "#210e09", silk: "#eab308", silkDark: "#a16207", baseOdds: 8.5, cls: "hr-c2", head: "hr_assets/hr_head_2.png" },
    { num: 3, name: "Royal Comet", coat: "#cfc9d4", shade: "#938b9c", mane: "#554e5d", silk: "#a855f7", silkDark: "#6b21a8", baseOdds: 5.6, cls: "hr-c3", head: "hr_assets/hr_head_3.png" },
    { num: 4, name: "Amber Blaze", coat: "#4e2f23", shade: "#2f1b13", mane: "#180c08", silk: "#f97316", silkDark: "#c2410c", baseOdds: 5.7, cls: "hr-c4", head: "hr_assets/hr_head_4.png" },
    { num: 5, name: "Sky Arrow", coat: "#8e593a", shade: "#5c3621", mane: "#2c170c", silk: "#38bdf8", silkDark: "#0284c7", baseOdds: 10.9, cls: "hr-c5", head: "hr_assets/hr_head_5.png" },
    { num: 6, name: "Crimson King", coat: "#7b3420", shade: "#4e1e11", mane: "#2a0e07", silk: "#ef4444", silkDark: "#991b1b", baseOdds: 2.9, cls: "hr-c6", head: "hr_assets/hr_head_6.png" },
  ];
  const HR_CHIPS = [10, 50, 100, 1000, 5000, 10000];
  const storageKey = recordsKey() + "-horseracing-v1";
  let hrHistory = [6, 3, 6, 1, 4, 3, 6, 1, 6, 6, 4];
  let jackpotPool = 5000000;
  let cashbackPct = 0.0;
  let cashbackReward = 5;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.history) && saved.history.length) {
      hrHistory = saved.history.filter(n => n >= 1 && n <= 6).slice(-24);
    }
    if (Number.isFinite(saved?.jackpot) && saved.jackpot >= 5000000) jackpotPool = saved.jackpot;
    if (Number.isFinite(saved?.cashbackPct)) cashbackPct = Math.max(0, Math.min(100, saved.cashbackPct));
  } catch {}
  function saveHrState() {
    try { localStorage.setItem(storageKey, JSON.stringify({ history: hrHistory.slice(-24), jackpot: jackpotPool, cashbackPct })); } catch {}
  }

  let alive = true;
  let rafId = 0;
  const timers = [];
  const intervals = [];
  const after = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
  const every = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); intervals.push(id); return id; };

  const sideBots = [
    { side: "L", role: "winner", name: "player_arz7F", av: "hr_assets/hr_av_1.png", bal: 483326, lane: -1, lanes: new Set() },
    { side: "L", role: "", name: "Alap Shikh", av: "hr_assets/hr_av_2.png", bal: 34242, lane: -1, lanes: new Set() },
    { side: "L", role: "", name: "player_xZUnB", av: "hr_assets/hr_av_3.png", bal: 45411, lane: -1, lanes: new Set() },
    { side: "R", role: "lucky", name: "player_frmCC", av: "hr_assets/hr_av_4.png", bal: 2770, lane: -1, lanes: new Set() },
    { side: "R", role: "", name: "Malli Nalwade", av: "hr_assets/hr_av_5.png", bal: 52674, lane: -1, lanes: new Set() },
    { side: "R", role: "", name: "Jk Ya Baba", av: "hr_assets/hr_av_6.png", bal: 27338, lane: -1, lanes: new Set() },
  ];

  const trackLoopImg = typeof Image === "function" ? new Image() : null;
  let trackLoopReady = false;
  const standImgs = HR_HORSES.map((_, idx) => {
    if (typeof Image !== "function") return null;
    const im = new Image();
    im.src = `hr_assets/hr_stand_${idx + 1}.png`;
    return im;
  });
  const runnerImgs = HR_HORSES.map((_, idx) => {
    if (typeof Image !== "function") return null;
    const im = new Image();
    im.src = `hr_assets/hr_runner_${idx + 1}.png`;
    return im;
  });
  if (trackLoopImg) {
    trackLoopImg.onload = () => { trackLoopReady = true; };
    trackLoopImg.src = "hr_assets/hr_track_loop.png";
    [
      "hr_assets/hr_clock_badge.png", "hr_assets/hr_coin_stack.png", "hr_assets/hr_rupee_coin.png",
      "hr_assets/hr_fly_chip.png", ...HR_HORSES.map(h => h.head), ...HR_CHIPS.map(v => `hr_assets/hr_chip_${v}.png`)
    ].forEach(s => { const i = new Image(); i.src = s; });
  }
  preloadHrAudio();

  let selectedChip = 10;
  let phase = "betting"; // betting | running | payout
  let roundNum = 0;
  let countdown = 14;
  let onlineCount = 819;
  let odds = HR_HORSES.map(h => h.baseOdds);
  let myBets = [0, 0, 0, 0, 0, 0];
  let lastBets = [0, 0, 0, 0, 0, 0];
  let totBets = [0, 0, 0, 0, 0, 0];
  let starFlags = [false, false, false, false, false, true];

  // Race kinematics state (0s Bet Stops! + Bell -> 750ms later Ready GO! + Smooth 20f Race)
  let raceStartPerf = 0;
  const STOP_BANNER_MS = 750;
  const TOTAL_RUN_MS = 12400;
  const COAST_MS = 850;
  let racePlan = [];
  let winnerIdx = 5;
  let cameraWorld = 0;
  let photoFlashed = false;
  const dustParticles = [];

  const imgEl = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src;
    im.alt = alt;
    if (cls) im.className = cls;
    return im;
  };
  const fmtMoney = n => {
    const r = Math.round(Number(n) * 100) / 100;
    return r >= 1000 ? Math.round(r).toLocaleString("en-IN") : r.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  };

  // DOM Shell
  const shell = el("div", "hr-shell");
  const flyLayer = el("div", "hr-fly-layer");
  const toastEl = el("div", "hr-toast");
  toastEl.hidden = true;
  let toastTid = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTid);
    toastTid = after(() => { toastEl.hidden = true; }, 2200);
  }

  // Top Header
  const topBar = el("header", "hr-top");
  const topLeft = el("div", "hr-top-left");
  const backBtn = button("", () => closeHubScreen());
  backBtn.className = "hr-glass-btn";
  backBtn.setAttribute("aria-label", tr("Return to lobby"));
  backBtn.append(imgEl("hr_assets/hr_btn_back.png", tr("Back")));

  const potBtn = button("", openJackpotModal);
  potBtn.className = "hr-pot-btn";
  potBtn.setAttribute("aria-label", tr("Jackpot"));
  const potAmtTxt = el("span", "hr-pot-amt", `₹${cashbackReward}`);
  const potPctTxt = el("span", "hr-pot-pct", `${cashbackPct.toFixed(1)}%`);
  potBtn.append(imgEl("hr_assets/hr_coin_stack.png", "₹"), potAmtTxt, potPctTxt);
  topLeft.append(backBtn, potBtn);

  const topCenter = el("div", "hr-top-center");
  const jpPill = button("", openJackpotModal);
  jpPill.className = "hr-jp-pill";
  const jpValEl = el("span", "hr-jp-lbl", `JACKPOT:${jackpotPool.toLocaleString("en-US")}`);
  jpPill.append(jpValEl, el("span", "hr-jp-info", "!"));

  const histPill = button("", openTrendModal);
  histPill.className = "hr-hist-pill";
  histPill.setAttribute("aria-label", tr("Race Trend"));
  topCenter.append(el("span", "hr-top-crest", "🐎"), jpPill, histPill, el("span", "hr-top-crest", "🐎"));

  const addCashBtn = button(tr("ADD CASH"), () => openAddCashScreen(500, openHorseRacingArena));
  addCashBtn.className = "hr-add-btn";
  addCashBtn.append(imgEl("hr_assets/hr_rupee_coin.png", "₹"));
  topBar.append(topLeft, topCenter, addCashBtn);

  function renderTopHist() {
    const items = hrHistory.slice(-11);
    histPill.replaceChildren(...items.map((n, idx) => {
      const cls = `hr-hist-ball hr-c${n}${idx === items.length - 1 ? " is-new" : ""}`;
      return el("span", cls, String(n));
    }));
  }

  // Body (Left 3 seats | Track + 6-Box Grid | Right 3 seats)
  const bodyEl = el("div", "hr-body");
  const leftSide = el("aside", "hr-side hr-side-left");
  const rightSide = el("aside", "hr-side hr-side-right");
  const seatDom = sideBots.map(bot => {
    const card = el("div", "hr-seat");
    if (bot.role === "winner") card.classList.add("is-winner-role");
    if (bot.role === "lucky") card.classList.add("is-lucky-role");
    const avWrap = el("div", "hr-av-wrap");
    const ring = el("div", "hr-av-ring");
    ring.append(imgEl(bot.av, bot.name));
    avWrap.append(ring);
    if (bot.role) {
      avWrap.append(el("span", "hr-role-ribbon", bot.role === "winner" ? "WINNER" : "LUCKY"));
    }
    const nm = el("div", "hr-seat-name", bot.name);
    const bal = el("div", "hr-seat-cash", `₹ ${bot.bal.toLocaleString("en-IN")}`);
    card.append(avWrap, nm, bal);
    (bot.side === "L" ? leftSide : rightSide).append(card);
    return { card, avWrap, nm, bal, avImg: ring.firstChild };
  });

  // Center Column: 60fps Canvas Track + 6-Card Betting Turf Board
  const centerEl = el("div", "hr-center");
  const trackStage = el("div", "hr-track-stage");
  const canvas = document.createElement("canvas");
  canvas.className = "hr-track-canvas";
  const clockWrap = el("div", "hr-clock-wrap");
  const clockNumEl = el("span", "hr-clock-num", "14");
  clockWrap.append(imgEl("hr_assets/hr_clock_badge.png", "Timer"), clockNumEl);
  const oddsCard = el("div", "hr-odds-card");
  const phaseToast = el("div", "hr-phase-toast", tr("Bet Stops!"));
  phaseToast.hidden = true;
  const photoFlash = el("div", "hr-photo-flash");

  const winBanner = el("div", "hr-win-banner");
  winBanner.hidden = true;
  const winMedallion = el("div", "hr-win-medallion");
  const winHeadImg = imgEl(HR_HORSES[0].head, "Winner");
  const winNumFlag = el("span", "hr-win-ribbon-num hr-c1", "1");
  winMedallion.append(winHeadImg, winNumFlag);
  const winCopy = el("div", "hr-win-copy");
  const winTitleTxt = el("b", "", tr("WIN"));
  const winOddsTxt = el("span", "", "6.8x");
  winCopy.append(winTitleTxt, winOddsTxt);
  const winBar = el("div", "hr-win-bar");
  winBar.append(winMedallion, winCopy);
  winBanner.append(winBar);

  trackStage.append(canvas, oddsCard, clockWrap, phaseToast, winBanner, photoFlash);

  // 6-Card Turf Betting Grid
  const betWrap = el("div", "hr-bet-wrap");
  const betGrid = el("div", "hr-bet-grid");
  const laneCards = HR_HORSES.map((h, i) => {
    const btn = button("", () => placeHrBet(i));
    btn.className = "hr-lane-card";
    const headRow = el("div", "hr-lane-head");
    const flag = el("span", `hr-num-flag ${h.cls}`, String(h.num));
    const oddsTxt = el("strong", "hr-lane-odds", `${h.baseOdds}x`);
    const tots = el("span", "hr-lane-tots");
    const myB = el("b", "", "0");
    const totVal = el("span", "", "/0");
    tots.append(myB, totVal);
    const star = el("span", "hr-fav-star", "★");
    headRow.append(flag, oddsTxt, tots, star);

    const bodyRow = el("div", "hr-lane-body");
    const headImg = imgEl(h.head, h.name, "hr-lane-head-img");
    const chipPit = el("div", "hr-lane-chips");
    const winStamp = el("div", "hr-card-winstamp", "");
    winStamp.hidden = true;
    bodyRow.append(headImg, chipPit);
    btn.append(headRow, bodyRow, winStamp);
    betGrid.append(btn);
    return { btn, oddsTxt, tots, myB, totVal, star, chipPit, winStamp, chipCount: 0 };
  });
  betWrap.append(betGrid);
  centerEl.append(trackStage, betWrap);
  bodyEl.append(leftSide, centerEl, rightSide);

  // Bottom Footer Dock
  const footerEl = el("footer", "hr-bottom");
  const botLeft = el("div", "hr-bot-left");
  const chatPop = el("div", "hr-chat-pop");
  chatPop.hidden = true;
  for (const line of ["Come on #6!", "Full speed!", "Big Win!", "Lucky race!", "Go #1!", "All in!"]) {
    chatPop.append(button(line, () => {
      chatPop.hidden = true;
      showSelfBubble(line);
    }));
  }
  const chatBtn = button("", () => { chatPop.hidden = !chatPop.hidden; });
  chatBtn.className = "hr-glass-btn";
  chatBtn.setAttribute("aria-label", tr("Quick Chat"));
  chatBtn.append(imgEl("hr_assets/hr_btn_chat.png", tr("Quick Chat")));

  const onlineBtn = button("", openPlayersModal);
  onlineBtn.className = "hr-online-btn";
  onlineBtn.setAttribute("aria-label", tr("Online Players"));
  const onlineCntEl = el("span", "hr-online-cnt", String(onlineCount));
  onlineBtn.append(document.createTextNode("👥"), onlineCntEl);

  const meChip = el("div", "hr-me-chip");
  const meAvBox = el("div", "hr-me-av");
  if (profile?.photo) {
    const customAv = el("span", "avatar-sprite tp-av-custom");
    applyAvatar(customAv);
    meAvBox.append(customAv);
  } else {
    meAvBox.append(imgEl("hr_assets/hr_av_self.png", profile?.name || "You"));
  }
  const meMeta = el("div", "hr-me-meta");
  const displayName = !profile?.name || ["Player Codex", "Local Guest", "Mobile Player"].includes(profile.name)
    ? "player_Ep3KB" : profile.name;
  const meNameEl = el("small", "", displayName);
  const meBalEl = el("strong", "hr-me-bal", `₹ ${fmtMoney(totalRs())}`);
  meBalEl.id = "hr-wallet-bal";
  meMeta.append(meNameEl, meBalEl);
  meChip.append(meAvBox, meMeta);
  botLeft.append(chatBtn, onlineBtn, meChip);

  const chipsRack = el("div", "hr-chips-rack");
  const chipPickBtns = HR_CHIPS.map(val => {
    const b = button("", () => {
      selectedChip = val;
      chipPickBtns.forEach(({ btn, v }) => btn.classList.toggle("is-selected", v === val));
      playHrSfx("select");
    });
    b.className = "hr-chip-pick" + (val === selectedChip ? " is-selected" : "");
    b.setAttribute("aria-label", `Chip ₹${val}`);
    b.append(imgEl(`hr_assets/hr_chip_${val}.png`, `₹${val}`));
    chipsRack.append(b);
    return { btn: b, v: val };
  });

  const botRight = el("div", "hr-bot-right");
  const rebetBtn = button(`↻ ${tr("Rebet")}`, () => {
    if (phase !== "betting") { showToast(tr("Wait for the next round to bet.")); return; }
    const sum = lastBets.reduce((a, b) => a + b, 0);
    if (sum <= 0) { showToast(tr("No previous bet to repeat.")); return; }
    if (totalRs() < sum) { showToast(tr("Insufficient cash!")); return; }
    lastBets.forEach((amt, idx) => {
      if (amt > 0) applyPlayerBet(idx, amt);
    });
    rebetBtn.disabled = true;
  });
  rebetBtn.className = "hr-rebet-btn";
  rebetBtn.disabled = true;

  const trendBtn = button("", openTrendModal);
  trendBtn.className = "hr-glass-btn";
  trendBtn.setAttribute("aria-label", tr("Race Trend"));
  trendBtn.append(imgEl("hr_assets/hr_btn_trend.png", tr("Race Trend")));
  botRight.append(rebetBtn, trendBtn);

  footerEl.append(botLeft, chipsRack, botRight);
  shell.append(topBar, bodyEl, footerEl, chatPop, toastEl, flyLayer);
  hubScreen.replaceChildren(shell);
  hubScreen.hidden = false;

  function showSelfBubble(txt) {
    const old = meChip.querySelector(".hr-chat-bubble");
    if (old) old.remove();
    const b = el("div", "hr-chat-bubble", txt);
    meChip.style.position = "relative";
    meChip.append(b);
    after(() => b.remove(), 2200);
  }

  function syncUiBets(updateWalletBar = true) {
    meBalEl.textContent = `₹ ${fmtMoney(totalRs())}`;
    jpValEl.textContent = `JACKPOT:${jackpotPool.toLocaleString("en-US")}`;
    potAmtTxt.textContent = `₹${cashbackReward}`;
    potPctTxt.textContent = `${cashbackPct.toFixed(1)}%`;
    if (updateWalletBar) renderPoints();
    laneCards.forEach((lc, i) => {
      lc.btn.classList.toggle("is-mybet", myBets[i] > 0);
      const myStr = fmtMoney(myBets[i]);
      const totStr = `/${Math.round(totBets[i])}`;
      if (lc.myB.textContent !== myStr) lc.myB.textContent = myStr;
      if (lc.totVal.textContent !== totStr) lc.totVal.textContent = totStr;
    });
  }

  function addMiniChip(laneIdx, val, skipFly = false) {
    const lc = laneCards[laneIdx];
    if (!lc) return;
    if (lc.chipCount < 44) {
      const chipSrc = HR_CHIPS.includes(val) ? `hr_assets/hr_chip_${val}.png` : "hr_assets/hr_fly_chip.png";
      const ch = imgEl(chipSrc, "", "hr-mini-chip");
      const rx = 4 + Math.random() * 72;
      const ry = 8 + Math.random() * 58;
      ch.style.left = `${rx.toFixed(1)}%`;
      ch.style.top = `${ry.toFixed(1)}%`;
      ch.style.transform = `rotate(${Math.round((Math.random() - 0.5) * 32)}deg)`;
      lc.chipPit.append(ch);
      lc.chipCount++;
    }
    if (!skipFly) {
      const p = el("span", "hr-box-plus", `+${val}`);
      lc.btn.append(p);
      after(() => p.remove(), 650);
    }
  }

  function flyStarTrailToLucky(fromEl) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const luckyTarget = seatDom[3]?.avWrap;
    const trRect = luckyTarget?.getBoundingClientRect?.();
    const fr = (fromEl || betWrap)?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width * (0.35 + Math.random() * 0.3);
    const sy = fr.top + fr.height * 0.4;
    const ex = trRect.left + trRect.width * 0.5 - 10;
    const ey = trRect.top + trRect.height * 0.5 - 10;
    for (let s = 0; s < 6; s++) {
      after(() => {
        const star = el("span", "hr-star-fly", "★");
        flyLayer.append(star);
        const mx = (sx + ex) * 0.5 + (Math.random() - 0.5) * 26;
        const my = Math.min(sy, ey) - 18 - s * 3;
        const anim = star.animate?.(
          [
            { transform: `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(.55) rotate(0deg)`, opacity: 0.98 },
            { transform: `translate3d(${mx.toFixed(1)}px,${my.toFixed(1)}px,0) scale(1.18) rotate(120deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate3d(${ex.toFixed(1)}px,${ey.toFixed(1)}px,0) scale(.42) rotate(240deg)`, opacity: 0.1 }
          ],
          { duration: 540, easing: "cubic-bezier(.22,.8,.36,1)", fill: "forwards" }
        );
        if (anim) anim.onfinish = () => star.remove();
        else star.remove();
      }, s * 65);
    }
  }

  function flyChip(fromEl, toEl, src) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fr = fromEl?.getBoundingClientRect?.();
    const trRect = toEl?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width / 2 - 12;
    const sy = fr.top + fr.height / 2 - 12;
    const ex = trRect.left + trRect.width * (0.45 + Math.random() * 0.25) - 12;
    const ey = trRect.top + trRect.height * (0.45 + Math.random() * 0.25) - 12;
    const tok = imgEl(src || "hr_assets/hr_fly_chip.png", "", "hr-fly-token");
    flyLayer.append(tok);
    const anim = tok.animate?.(
      [
        { transform: `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(1.08)`, opacity: 0.95 },
        { transform: `translate3d(${((sx+ex)/2).toFixed(1)}px,${(Math.min(sy,ey)-28).toFixed(1)}px,0) scale(1.18)`, opacity: 1, offset: 0.5 },
        { transform: `translate3d(${ex.toFixed(1)}px,${ey.toFixed(1)}px,0) scale(.76)`, opacity: 0.2 }
      ],
      { duration: 390, easing: "cubic-bezier(.22,.8,.36,1)", fill: "forwards" }
    );
    if (anim) anim.onfinish = () => tok.remove();
    else tok.remove();
  }

  function applyPlayerBet(laneIdx, amount) {
    wallet.cash = Math.round((wallet.cash - amount) * 100) / 100;
    myBets[laneIdx] += amount;
    totBets[laneIdx] += amount;
    cashbackPct = Math.min(100, Math.round((cashbackPct + amount * 0.04) * 10) / 10);
    saveWallet();
    saveHrState();
    const chipSrc = HR_CHIPS.includes(amount) ? `hr_assets/hr_chip_${amount}.png` : `hr_assets/hr_chip_${selectedChip}.png`;
    const activeChipBtn = chipPickBtns.find(c => c.v === selectedChip)?.btn || meAvBox;
    flyChip(activeChipBtn, laneCards[laneIdx].chipPit, chipSrc);
    addMiniChip(laneIdx, amount, false);
    playHrSfx("chip");
    syncUiBets();
  }

  function placeHrBet(laneIdx) {
    if (phase !== "betting") {
      showToast(tr("Wait for the next round to bet."));
      return;
    }
    if (totalRs() < selectedChip) {
      showToast(tr("Insufficient cash!"));
      return;
    }
    applyPlayerBet(laneIdx, selectedChip);
  }

  // Modals: Trend, Online Players, Jackpot & Cashback
  function openHrModal(titleTxt, fillFn) {
    const dlg = el("dialog", "hr-modal");
    const hd = el("div", "hr-modal-head");
    const xBtn = button("✕", () => dlg.close());
    xBtn.className = "hr-modal-close";
    xBtn.setAttribute("aria-label", tr("Close"));
    hd.append(el("h3", "", titleTxt), xBtn);
    const content = el("div", "hr-modal-body");
    fillFn(content, dlg);
    dlg.append(hd, content);
    shell.append(dlg);
    dlg.addEventListener("close", () => dlg.remove(), { once: true });
    dlg.showModal();
  }

  function openTrendModal() {
    openHrModal(tr("Race Trend"), box => {
      const counts = [0, 0, 0, 0, 0, 0];
      hrHistory.forEach(n => { if (n >= 1 && n <= 6) counts[n - 1]++; });
      const tot = Math.max(1, hrHistory.length);
      const grid = el("div", "hr-trend-grid");
      HR_HORSES.forEach((h, i) => {
        const pct = Math.round((counts[i] / tot) * 100);
        const st = el("div", "hr-trend-stat");
        st.append(imgEl(h.head, h.name), el("span", `hr-num-flag ${h.cls}`, String(h.num)), el("b", "", `${pct}%`), el("small", "", `${counts[i]} wins`));
        grid.append(st);
      });
      const balls = el("div", "hr-trend-balls");
      hrHistory.forEach((n, idx) => {
        balls.append(el("span", `hr-hist-ball hr-c${n}${idx === hrHistory.length - 1 ? " is-new" : ""}`, String(n)));
      });
      box.append(grid, balls);
    });
  }

  function openPlayersModal() {
    openHrModal(`${tr("Online Players")} (${onlineCount})`, box => {
      const list = el("div", "hr-players-list");
      const rows = [
        { name: `${displayName} (You)`, av: profile?.photo ? "" : "hr_assets/hr_av_self.png", bal: totalRs() },
        ...sideBots.map(b => ({ name: b.name, av: b.av, bal: b.bal })),
      ];
      rows.forEach(r => {
        const row = el("div", "hr-player-row");
        const l = el("div", "hr-player-left");
        l.append(imgEl(r.av || "hr_assets/hr_av_self.png", r.name), el("strong", "", r.name));
        row.append(l, el("span", "hr-me-bal", `₹ ${fmtMoney(r.bal)}`));
        list.append(row);
      });
      box.append(list);
    });
  }

  function openJackpotModal() {
    openHrModal(`${tr("Jackpot")} ₹${jackpotPool.toLocaleString("en-US")}`, (box, dlg) => {
      const p1 = el("p", "", `Pick Horse #1–#6 and win up to 10.9x! Favorite horses carry a ★ badge.`);
      const p2 = el("p", "", `Cashback Pot Progress: ${cashbackPct.toFixed(1)}% towards ₹${cashbackReward} instant reward.`);
      box.append(p1, p2);
      if (cashbackPct >= 100) {
        const claim = button(`Claim ₹${cashbackReward}`, () => {
          wallet.cash = Math.round((wallet.cash + cashbackReward) * 100) / 100;
          cashbackPct = 0;
          saveWallet();
          saveHrState();
          syncUiBets();
          playHrSfx("payout");
          dlg.close();
          showToast(`+₹${cashbackReward} Cashback Claimed!`);
        });
        claim.className = "hr-rebet-btn";
        box.append(claim);
      }
    });
  }

  // 60FPS 4-Pose Centroid-Locked Sprite-Sheet Canvas Renderer (4x1 1280x210, 0-Hitch Track Pan)
  let lastScrollPx = 0;
  let prevFramePerf = 0;
  const stridePhases = [0.0, 1.1, 2.2, 0.5, 1.7, 2.9];
  const prevPositions = [0, 0, 0, 0, 0, 0];
  function drawRaceSpriteHorse(ctx, x, y, trackH, laneIdx, horse, framePos, isRunning, nowPerf) {
    const runH = Math.max(60, trackH * 0.52);
    const cellW = 320;
    const cellH = 210;
    const standImg = standImgs[laneIdx];
    const runImg = runnerImgs[laneIdx];
    const cycleRad = (framePos / 4) * Math.PI * 2;
    const bounce = isRunning
      ? (-Math.sin(cycleRad + 0.35) * (runH * 0.026))
      : (Math.sin(nowPerf * 0.0042 + laneIdx) * (runH * 0.007));
    const pitch = isRunning ? (Math.cos(cycleRad) * 0.028) : 0;

    // Oval ground contact shadow beneath hooves
    ctx.save();
    ctx.fillStyle = "rgba(38, 20, 4, 0.34)";
    ctx.beginPath();
    ctx.ellipse(x + runH * 0.02, y + runH * 0.385, runH * 0.44, runH * 0.075, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    let drawn = false;
    if (isRunning && runImg && (runImg.complete ?? true) && (runImg.naturalWidth || runImg.width) >= cellW * 4 && (runImg.naturalHeight || runImg.height) >= cellH) {
      const fIdx = Math.abs(Math.floor(framePos)) % 4;
      const drawW = runH * (cellW / cellH);
      ctx.save();
      if (typeof ctx.translate === "function") ctx.translate(x, y + bounce);
      if (pitch && typeof ctx.rotate === "function") ctx.rotate(pitch);
      const dx = typeof ctx.translate === "function" ? (-drawW * 0.52) : (x - drawW * 0.52);
      const dy = typeof ctx.translate === "function" ? (-runH * 0.50) : (y + bounce - runH * 0.50);
      ctx.drawImage(runImg, fIdx * cellW + 2, 2, cellW - 4, cellH - 4, dx, dy, drawW, runH);
      ctx.restore();
      drawn = true;
    } else if (!isRunning && standImg && (standImg.complete ?? true) && (standImg.naturalWidth || standImg.width) > 0) {
      const sw = standImg.naturalWidth || standImg.width;
      const sh = standImg.naturalHeight || standImg.height;
      const standH = runH * 0.82;
      const drawW = standH * (sw / sh);
      ctx.drawImage(standImg, 0, 0, sw, sh, x - drawW * 0.56, y - standH * 0.50 + bounce, drawW, standH);
      drawn = true;
    }

    if (!drawn) {
      const sc = runH / 86;
      ctx.save();
      if (typeof ctx.translate === "function") ctx.translate(x, y + bounce);
      ctx.fillStyle = horse.coat;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26 * sc, 9 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = horse.silk;
      ctx.beginPath();
      ctx.roundRect(-9 * sc, -11 * sc, 18 * sc, 10 * sc, 3 * sc);
      ctx.fill();
      ctx.restore();
    }

    if (isRunning && Math.random() < 0.28 && dustParticles.length < 32) {
      dustParticles.push({
        x: x - runH * (0.38 + Math.random() * 0.16),
        y: y + runH * 0.37,
        vx: -2.6 - Math.random() * 1.8,
        vy: -0.35 - Math.random() * 0.6,
        r: runH * (0.036 + Math.random() * 0.042),
        alpha: 0.42,
      });
    }
    return x + runH * 0.56;
  }

  function renderTrackCanvas(nowPerf) {
    const rect = trackStage.getBoundingClientRect?.();
    const cw = Math.max(320, Math.round(rect?.width || 560));
    const ch = Math.max(130, Math.round(rect?.height || 185));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    const ctx = canvas.getContext?.("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Update Race Kinematics (starts cleanly on phase === "running" after Bet Stops + Bell!)
    const startWorldX = cw * 0.135;
    const raceSpanPx = cw * 4.4;
    const finishWorldX = startWorldX + raceSpanPx;
    const leadTargetScreenX = cw * 0.66;
    const maxFinishScroll = finishWorldX - cw * 0.84;

    const positions = [0, 0, 0, 0, 0, 0];
    const isGalloping = phase === "running";
    let scrollPx = phase === "payout" ? lastScrollPx : 0;

    if (isGalloping && racePlan.length === 6) {
      const originPerf = raceStartPerf || nowPerf;
      const elMs = Math.max(0, nowPerf - originPerf);
      const t = Math.min(1, elMs / TOTAL_RUN_MS);
      const coastT = elMs > TOTAL_RUN_MS ? Math.min(1, (elMs - TOTAL_RUN_MS) / COAST_MS) : 0;
      for (let i = 0; i < 6; i++) {
        const rp = racePlan[i];
        // Ultra-smooth C1 cubic acceleration out of the starting gate
        const gateEase = t < 0.14 ? (t * t * (0.28 - t) / (0.14 * 0.14 * 0.14) * 0.14) : t;
        const surge = Math.sin(t * Math.PI * rp.waves + rp.phase) * rp.amp * (1 - t) * t * 2.5;
        const kick = t > 0.72 ? ((t - 0.72) / 0.28) * rp.kick : 0;
        let p = gateEase * rp.finalPos + surge + kick * (1 - t * 0.22);
        const blendFinal = t > 0.86 ? (t - 0.86) / 0.14 : 0;
        p = p * (1 - blendFinal) + (t * rp.finalPos) * blendFinal;
        if (coastT > 0) p += coastT * 0.085;
        positions[i] = Math.max(0, p);
      }
      const leadPos = Math.max(...positions);
      const leadWorldX = startWorldX + leadPos * raceSpanPx;
      scrollPx = Math.min(maxFinishScroll, Math.max(0, leadWorldX - leadTargetScreenX));
      lastScrollPx = scrollPx;

      if (t >= 1 && !photoFlashed) {
        photoFlashed = true;
        photoFlash.classList.remove("is-flash");
        void photoFlash.offsetWidth;
        photoFlash.classList.add("is-flash");
        playHrSfx("finish");
        after(() => {
          if (phase === "running") showWinnerAndPayout();
        }, COAST_MS);
      }
    } else if (phase === "betting" || phase === "locked") {
      scrollPx = 0;
      lastScrollPx = 0;
    }

    // 2. Draw Seamless Track Background
    if (trackLoopReady && trackLoopImg.width) {
      const tileW = (trackLoopImg.width / trackLoopImg.height) * ch;
      const offX = -(scrollPx % tileW);
      for (let dx = offX; dx < cw; dx += tileW) {
        ctx.drawImage(trackLoopImg, dx, 0, tileW + 1.5, ch);
      }
    } else {
      const gSky = ctx.createLinearGradient(0, 0, 0, ch * 0.28);
      gSky.addColorStop(0, "#87cefa"); gSky.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = gSky; ctx.fillRect(0, 0, cw, ch * 0.28);
      ctx.fillStyle = "#84cc16"; ctx.fillRect(0, ch * 0.24, cw, ch * 0.06);
      ctx.fillStyle = "#c98a32"; ctx.fillRect(0, ch * 0.30, cw, ch * 0.70);
    }

    // 3. Draw Start Line & Finish Post in World Space
    const startGateX = startWorldX + cw * 0.045 - scrollPx;
    const finishLineX = finishWorldX - scrollPx;
    const dirtTop = ch * 0.285;
    if (startGateX > -20 && startGateX < cw + 20) {
      ctx.fillStyle = "rgba(255,255,255,0.84)";
      ctx.fillRect(startGateX, dirtTop, 3, ch - dirtTop);
    }
    if (finishLineX > -30 && finishLineX < cw + 30) {
      const postW = Math.max(4, cw * 0.0085);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(finishLineX, dirtTop, postW, (ch - dirtTop) * 0.22);
      ctx.fillRect(finishLineX, dirtTop + (ch - dirtTop) * 0.78, postW, (ch - dirtTop) * 0.22);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(finishLineX, dirtTop + (ch - dirtTop) * 0.22, postW, (ch - dirtTop) * 0.56);
    }

    // 4. Render & Update Sand Dust Particles
    for (let k = dustParticles.length - 1; k >= 0; k--) {
      const pt = dustParticles[k];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.r += 0.16;
      pt.alpha -= 0.028;
      if (pt.alpha <= 0) {
        dustParticles.splice(k, 1);
        continue;
      }
      ctx.fillStyle = `rgba(214, 168, 102, ${pt.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Render All 6 Horses Depth-Sorted (Lane 1 back -> Lane 6 front)
    const dtMs = prevFramePerf ? Math.min(50, Math.max(0, nowPerf - prevFramePerf)) : 16.67;
    prevFramePerf = nowPerf;
    const leadIdx = positions.indexOf(Math.max(...positions));
    let leadNoseX = cw * 0.25;
    if (phase !== "payout") {
      for (let i = 0; i < 6; i++) {
        const hx = isGalloping
          ? (startWorldX + positions[i] * raceSpanPx - scrollPx)
          : (cw * (0.102 + i * 0.006));
        const hy = ch * (0.315 + i * 0.105);
        if (isGalloping) {
          const instVel = dtMs > 0 ? Math.max(0, (positions[i] - prevPositions[i]) / (dtMs / 1000)) : 0.0806;
          const speedMul = Math.max(0.75, Math.min(1.22, 0.72 + (instVel / 0.0806) * 0.32));
          stridePhases[i] = (stridePhases[i] + dtMs * 0.0128 * speedMul) % 4;
          prevPositions[i] = positions[i];
        } else {
          prevPositions[i] = 0;
        }
        const noseX = drawRaceSpriteHorse(ctx, hx, hy, ch, i, HR_HORSES[i], isGalloping ? stridePhases[i] : 0, isGalloping, nowPerf);
        if (i === leadIdx) leadNoseX = noseX;
      }
    }

    // 6. Vertical White Lead Tracer Line + Pointed #n Pennant
    if (isGalloping && leadNoseX < cw + 35) {
      const tracerX = Math.min(cw - 26, Math.max(20, leadNoseX + 8));
      const leadHorse = HR_HORSES[leadIdx];
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fillRect(tracerX, dirtTop * 0.35, 1.8, ch - dirtTop * 0.35);

      const pw = Math.max(18, ch * 0.115);
      const ph = Math.max(16, ch * 0.105);
      const py = dirtTop + ch * 0.06;
      const px = tracerX + 5;
      ctx.fillStyle = leadHorse.silk;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + pw - 5, py);
      ctx.lineTo(px + pw, py + ph * 0.5);
      ctx.lineTo(px + pw - 5, py + ph);
      ctx.lineTo(px, py + ph);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = `900 ${Math.max(10, Math.round(ph * 0.72))}px system-ui,sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(leadHorse.num), px + (pw - 4) * 0.5, py + ph * 0.52);
    }

    ctx.restore();
  }

  function frameLoop(nowPerf) {
    if (!alive) return;
    renderTrackCanvas(nowPerf);
    rafId = requestAnimationFrame(frameLoop);
  }
  if (typeof requestAnimationFrame === "function") {
    rafId = requestAnimationFrame(frameLoop);
  }

  function renderOddsOverlay() {
    oddsCard.replaceChildren(...HR_HORSES.map((h, i) => {
      const r = el("div", "hr-odds-row");
      r.append(el("span", `hr-odds-tag ${h.cls}`, String(h.num)), el("span", "", `${odds[i]}x`));
      return r;
    }));
  }

  function startRound() {
    roundNum++;
    phase = "betting";
    countdown = 14;
    racePlan = [];
    photoFlashed = false;
    cameraWorld = 0;
    lastScrollPx = 0;
    prevFramePerf = 0;
    prevPositions.fill(0);
    dustParticles.length = 0;

    // Generate balanced fresh odds each round
    const pool = shuffle([2.9, 5.6, 5.7, 6.8, 8.5, 10.9]);
    odds = pool.map(v => Math.max(2.6, Math.round((v + (Math.random() - 0.5) * 0.4) * 10) / 10));
    const sorted = [...odds].map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
    starFlags = odds.map((_, idx) => sorted[0].i === idx || sorted[1].i === idx);

    myBets = [0, 0, 0, 0, 0, 0];
    totBets = [0, 0, 0, 0, 0, 0];
    sideBots.forEach(b => { b.lane = -1; b.lanes.clear(); });
    laneCards.forEach((lc, i) => {
      lc.btn.classList.remove("is-win", "is-mybet");
      lc.winStamp.hidden = true;
      lc.winStamp.textContent = "";
      lc.oddsTxt.textContent = `${odds[i]}x`;
      lc.star.classList.toggle("is-off", !starFlags[i]);
      lc.chipPit.replaceChildren();
      lc.chipCount = 0;
    });

    winBanner.hidden = true;
    phaseToast.hidden = true;
    clockWrap.hidden = false;
    clockWrap.classList.remove("is-urg");
    clockNumEl.textContent = String(countdown);
    oddsCard.hidden = false;
    renderOddsOverlay();

    const prevTotal = lastBets.reduce((a, b) => a + b, 0);
    rebetBtn.disabled = prevTotal <= 0;
    onlineCount = 812 + Math.floor(Math.random() * 22);
    onlineCntEl.textContent = String(onlineCount);
    setHrBgm("hr_bgm_lobby", true);
    playHrSfx("horn");
    syncUiBets(true);
  }

  function prepareRacePlan() {
    if (racePlan.length === 6) return;
    const weights = odds.map(o => 1 / o);
    const wSum = weights.reduce((a, b) => a + b, 0);
    let pickRoll = Math.random() * wSum;
    winnerIdx = 0;
    for (let i = 0; i < 6; i++) {
      pickRoll -= weights[i];
      if (pickRoll <= 0) { winnerIdx = i; break; }
    }
    const gaps = shuffle([0.022, 0.046, 0.072, 0.104, 0.136]);
    let gCursor = 0;
    racePlan = HR_HORSES.map((_, i) => ({
      finalPos: i === winnerIdx ? 1.0 : 1.0 - gaps[gCursor++],
      waves: 1.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      amp: 0.032 + Math.random() * 0.042,
      kick: i === winnerIdx ? 0.068 : (Math.random() - 0.35) * 0.028,
    }));
  }

  function stopBetsAndLaunchRace() {
    if (phase !== "betting") return;
    phase = "locked";
    rebetBtn.disabled = true;
    clockWrap.hidden = true;
    clockWrap.classList.remove("is-urg");
    oddsCard.hidden = true;
    phaseToast.textContent = tr("Bet Stops!");
    phaseToast.hidden = false;
    playHrSfx("bell");
    prepareRacePlan();
    lastBets = [...myBets];

    after(() => {
      if (phase !== "locked") return;
      phase = "running";
      phaseToast.hidden = true;
      playHrSfx("ready_go");
      setHrBgm("hr_bgm_race", false);
      raceStartPerf = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      after(() => {
        if (phase === "running") showWinnerAndPayout();
      }, TOTAL_RUN_MS + COAST_MS + 120);
    }, STOP_BANNER_MS);
  }

  function floatPayout(targetEl, amount) {
    if (!targetEl || amount <= 0) return;
    const p = el("div", "hr-payout-pop", `+${Math.round(amount)}`);
    targetEl.append(p);
    after(() => p.remove(), 1950);
  }

  function showWinnerAndPayout() {
    if (phase === "payout") return;
    phase = "payout";
    const winHorse = HR_HORSES[winnerIdx];
    const winMult = odds[winnerIdx];
    hrHistory.push(winHorse.num);
    if (hrHistory.length > 24) hrHistory = hrHistory.slice(-24);
    jackpotPool += 500 + Math.floor(Math.random() * 1200);
    saveHrState();
    renderTopHist();

    winHeadImg.src = winHorse.head;
    winNumFlag.className = `hr-win-ribbon-num ${winHorse.cls}`;
    winNumFlag.textContent = String(winHorse.num);
    winOddsTxt.textContent = `${winMult}x`;
    winBanner.hidden = false;
    laneCards[winnerIdx].btn.classList.add("is-win");
    laneCards[winnerIdx].winStamp.textContent = `${tr("WIN")} x${winMult}`;
    laneCards[winnerIdx].winStamp.hidden = false;
    setHrBgm("");
    playHrSfx("win");

    // Clear losing chip piles visually & keep winning card chips
    laneCards.forEach((lc, idx) => {
      if (idx !== winnerIdx) {
        lc.chipPit.replaceChildren();
        lc.chipCount = 0;
      }
    });

    // Credit player winnings immediately, animate coins shower at 620ms
    const myWin = Math.round(myBets[winnerIdx] * winMult * 100) / 100;
    if (myWin > 0) {
      wallet.cash = Math.round((wallet.cash + myWin) * 100) / 100;
      saveWallet();
    }
    const coinDelay = 620;
    after(() => {
      if (myWin > 0) {
        for (let k = 0; k < 3; k++) {
          after(() => flyChip(laneCards[winnerIdx].chipPit, meAvBox, "hr_assets/hr_fly_chip.png"), k * 90);
        }
        floatPayout(meChip, myWin);
        showToast(`${tr("WIN")} +₹${fmtMoney(myWin)} (#${winHorse.num} ${winMult}x)`);
      }

      let anyBotWon = false;
      sideBots.forEach((b, idx) => {
        const won = b.lanes.has(winnerIdx) || idx === (winnerIdx % 3);
        if (won) {
          anyBotWon = true;
          const gain = Math.round([15000, 7500, 3200, 4800, 2400, 5600][idx % 6] * (winMult / 4.2));
          b.bal += gain;
          seatDom[idx].bal.textContent = `₹ ${b.bal.toLocaleString("en-IN")}`;
          for (let c = 0; c < 4; c++) {
            after(() => flyChip(laneCards[winnerIdx].chipPit, seatDom[idx].avWrap, "hr_assets/hr_chip_1000.png"), c * 70);
          }
          floatPayout(seatDom[idx].card, gain);
        }
      });

      if (myWin > 0 || anyBotWon) playHrSfx("coins");
      syncUiBets();
    }, coinDelay);

    after(startRound, 4300);
  }

  // Dense multi-chip bright casino waves (10/50/100 + online crowd stream) & golden stars
  const BOT_CHIP_POOL = [10, 10, 10, 50, 50, 100, 100, 1000];
  every(() => {
    if (phase !== "betting") return;
    const numDrops = 6 + Math.floor(Math.random() * 5);
    for (let k = 0; k < numDrops; k++) {
      const laneIdx = Math.floor(Math.random() * 6);
      const val = BOT_CHIP_POOL[Math.floor(Math.random() * BOT_CHIP_POOL.length)];
      totBets[laneIdx] += val;
      const botIdx = Math.floor(Math.random() * sideBots.length);
      sideBots[botIdx].lane = laneIdx;
      sideBots[botIdx].lanes.add(laneIdx);
      addMiniChip(laneIdx, val, true);
      if (k < 4 && flyLayer.children.length < 24) {
        const originEl = k < 2 ? onlineBtn : seatDom[botIdx].avWrap;
        flyChip(originEl, laneCards[laneIdx].chipPit, `hr_assets/hr_chip_${val}.png`);
      }
    }
    syncUiBets(false);
  }, 460);

  every(() => {
    if (phase !== "betting") return;
    countdown -= 1;
    if (countdown <= 0) {
      clockNumEl.textContent = "0";
      stopBetsAndLaunchRace();
      return;
    }
    clockNumEl.textContent = String(countdown);
    if (countdown === 10 || countdown === 7 || countdown === 4) flyStarTrailToLucky(betWrap);
    const isUrg = countdown <= 3;
    clockWrap.classList.toggle("is-urg", isUrg);
    playHrSfx(isUrg ? "warn" : "tick");
  }, 1000);

  hubCleanup = () => {
    alive = false;
    if (rafId) cancelAnimationFrame(rafId);
    while (timers.length) clearTimeout(timers.pop());
    while (intervals.length) clearInterval(intervals.pop());
    flyLayer.replaceChildren();
    setHrBgm("");
  };

  renderTopHist();
  startRound();
}

const CS_SYMBOLS = [
  { id: "10", img: "cs_assets/cs_sym_10.png", name: "10" },
  { id: "J", img: "cs_assets/cs_sym_j.png", name: "J" },
  { id: "Q", img: "cs_assets/cs_sym_q.png", name: "Q" },
  { id: "K", img: "cs_assets/cs_sym_k.png", name: "K" },
  { id: "A", img: "cs_assets/cs_sym_a.png", name: "A" },
  { id: "fielder", img: "cs_assets/cs_sym_fielder.png", name: "Fielder" },
  { id: "keeper", img: "cs_assets/cs_sym_keeper.png", name: "Keeper" },
  { id: "bowler", img: "cs_assets/cs_sym_bowler.png", name: "Bowler" },
  { id: "batsman", img: "cs_assets/cs_sym_batsman.png", name: "Batsman" },
  { id: "wild", img: "cs_assets/cs_sym_wild.png", name: "Wild" },
  { id: "trophy", img: "cs_assets/cs_sym_trophy.png", name: "Trophy" },
  { id: "fireball", img: "cs_assets/cs_sym_fireball.png", name: "Fireball" },
];
const CS_SYM_MAP = Object.fromEntries(CS_SYMBOLS.map(s => [s.id, s]));
const CS_REGULAR_IDS = ["10", "J", "Q", "K", "A", "fielder", "keeper", "bowler", "batsman"];
const CS_PAYTABLE = {
  "10": [0, 0, 25, 80, 250],
  "J": [0, 0, 30, 95, 300],
  "Q": [0, 0, 35, 110, 360],
  "K": [0, 0, 45, 140, 450],
  "A": [0, 0, 60, 180, 600],
  fielder: [0, 0, 90, 280, 900],
  keeper: [0, 0, 120, 380, 1250],
  bowler: [0, 0, 160, 520, 1800],
  batsman: [0, 0, 240, 800, 2800],
};
const CS_BET_DENOMS = [0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10];
const CS_BASE_WEIGHTS = {
  "10": 18, "J": 17, "Q": 15, "K": 14, "A": 12,
  fielder: 9, keeper: 7, bowler: 6, batsman: 5,
  wild: 6, trophy: 3.4, fireball: 0,
};

function csEvaluateWays(grid, multGrid, coinDenom, totalBet, freeMode = false, fireballPot = 0) {
  const winCells = new Set();
  const wayWins = [];
  let waysTotal = 0;

  for (const sym of CS_REGULAR_IDS) {
    let wayFactor = 0;
    let matchCols = 0;
    const matchedCoords = [];
    for (let c = 0; c < 5; c++) {
      let colFactor = 0;
      const colCells = [];
      for (let r = 0; r < 3; r++) {
        const cell = grid[c][r];
        if (cell === sym || (c > 0 && cell === "wild")) {
          colFactor += (cell === "wild" && multGrid?.[c]?.[r] === 2) ? 2 : 1;
          colCells.push(`${c},${r}`);
        }
      }
      if (!colFactor) break;
      matchCols += 1;
      wayFactor = c === 0 ? colFactor : wayFactor * colFactor;
      matchedCoords.push(...colCells);
    }
    if (matchCols >= 3) {
      const payUnits = CS_PAYTABLE[sym][matchCols - 1];
      const payout = Math.round(payUnits * coinDenom * wayFactor * 100) / 100;
      waysTotal = Math.round((waysTotal + payout) * 100) / 100;
      wayWins.push({ sym, len: matchCols, wayFactor, payout });
      matchedCoords.forEach(k => winCells.add(k));
    }
  }

  const trophyCoords = [];
  const fireballCoords = [];
  let hasWildHit = false;
  for (let c = 0; c < 5; c++) {
    for (let r = 0; r < 3; r++) {
      const sym = grid[c][r];
      if (sym === "trophy") trophyCoords.push(`${c},${r}`);
      else if (sym === "fireball" && freeMode) fireballCoords.push(`${c},${r}`);
      else if (sym === "wild" && winCells.has(`${c},${r}`)) hasWildHit = true;
    }
  }

  let scatterWin = 0;
  let triggeredFree = 0;
  if (trophyCoords.length >= 3) {
    const sMult = trophyCoords.length >= 5 ? 25 : trophyCoords.length === 4 ? 5 : 2;
    scatterWin = Math.round(totalBet * sMult * 100) / 100;
    triggeredFree = freeMode ? 3 : 5;
    trophyCoords.forEach(k => winCells.add(k));
  }

  let fireballWin = 0;
  if (freeMode && fireballCoords.length > 0 && fireballPot > 0) {
    fireballWin = Math.round(fireballPot * fireballCoords.length * 100) / 100;
    fireballCoords.forEach(k => winCells.add(k));
  }

  const totalWin = Math.round((waysTotal + scatterWin + fireballWin) * 100) / 100;
  return { totalWin, waysTotal, scatterWin, fireballWin, fireballHits: fireballCoords.length, triggeredFree, hasWildHit, wayWins, winCells };
}

function openCricketStarArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-cricketstar";
  inGameMusic = true;
  preloadCsAudio();

  const imgEl = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src;
    im.alt = alt;
    im.draggable = false;
    if (cls) im.className = cls;
    return im;
  };
  const fmtMoney = n => {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return v % 1 === 0 ? v.toLocaleString("en-IN") : v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  let alive = true;
  let rafId = 0;
  const timers = [];
  const after = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };

  let betIdx = 0;
  let turboMode = false;
  let autoMode = false;
  let exActive = false;
  let freeSpinsLeft = 0;
  let freeSpinsTotal = 5;
  let freeTotalWin = 0;
  let fireballPot = 0;
  let cashbackPct = 0.2;
  let spinning = false;
  let pendingOutcome = null;
  let activeGrid = [
    ["A", "batsman", "10"],
    ["K", "wild", "Q"],
    ["fielder", "trophy", "bowler"],
    ["keeper", "J", "A"],
    ["batsman", "10", "K"],
  ];
  let activeMults = Array.from({ length: 5 }, () => [1, 1, 1]);

  const shell = el("section", "cs-shell");
  shell.setAttribute("aria-label", tr("Cricket Star"));

  // Top Bar
  const topBar = el("header", "cs-topbar");
  const topLeft = el("div", "cs-top-left");
  const backBtn = button("", closeHubScreen);
  backBtn.className = "cs-icon-btn cs-back-btn";
  backBtn.setAttribute("aria-label", tr("Back"));
  backBtn.append(imgEl("cs_assets/cs_btn_back.png", tr("Back")));

  const bonusBtn = button("", openBonusModal);
  bonusBtn.className = "cs-icon-btn cs-bonus-btn";
  bonusBtn.setAttribute("aria-label", tr("Cashback"));
  const bonusAmtEl = el("span", "cs-bonus-amt", "₹5");
  const bonusPctEl = el("span", "cs-bonus-pct", `${cashbackPct.toFixed(1)}%`);
  bonusBtn.append(imgEl("cs_assets/cs_btn_bonus.png", tr("Bonus")), bonusAmtEl, bonusPctEl);
  topLeft.append(backBtn, bonusBtn);

  const logoWrap = el("div", "cs-logo-wrap");
  logoWrap.append(imgEl("cs_assets/cs_logo.png", "Cricket Star", "cs-logo-img"));

  const topRight = el("div", "cs-top-right");
  const fireballHud = el("div", "cs-fireball-pot");
  fireballHud.hidden = true;
  const fireballHudVal = el("span", "", "₹0");
  fireballHud.append(imgEl("cs_assets/cs_sym_fireball.png", "Fireball"), fireballHudVal);

  const balPill = el("div", "cs-bal-pill");
  const balValEl = el("span", "cs-bal-val", `₹ ${formatTpAmount(totalRs())}`);
  balValEl.id = "cs-wallet-bal";
  const addCashBtn = button(tr("ADD"), () => {
    setHrBgm("");
    openAddCashScreen(100, openCricketStarArena);
  });
  addCashBtn.className = "cs-add-btn";
  balPill.append(balValEl, addCashBtn);
  topRight.append(fireballHud, balPill);
  topBar.append(topLeft, logoWrap, topRight);

  // Stage (Left Wing | 5x3 Cabinet | Right Wing)
  const stage = el("main", "cs-stage");
  const leftWing = el("div", "cs-wing");
  const waysLeftBtn = button("", openPaytableModal);
  waysLeftBtn.className = "cs-ways-btn";
  waysLeftBtn.setAttribute("aria-label", "243 Ways");
  waysLeftBtn.append(imgEl("cs_assets/cs_ways_left.png", "243"));

  const exBtn = button("", handleExClick);
  exBtn.className = "cs-side-btn cs-ex-btn";
  exBtn.setAttribute("aria-label", "EX1 Feature");
  const exTag = el("span", "cs-ex-tag", "VIP");
  exBtn.append(imgEl("cs_assets/cs_btn_ex.png", "EX1"), el("span", "cs-ex-q", "?"), exTag);
  leftWing.append(el("div", "cs-wing-spacer"), waysLeftBtn, exBtn);

  const cabinet = el("div", "cs-cabinet");
  const reelsGrid = el("div", "cs-reels-grid");
  const reels = Array.from({ length: 5 }, (_, c) => {
    const colEl = el("div", "cs-reel-col");
    const stripEl = el("div", "cs-reel-strip");
    const auraEl = el("div", "cs-golden-aura");
    colEl.append(stripEl, auraEl);
    reelsGrid.append(colEl);
    return {
      colEl,
      stripEl,
      state: "idle",
      yPct: 0,
      speed: 245,
      stopAt: 0,
      brakeStart: 0,
      brakeDur: 240,
      isGolden: false,
      loopSyms: ["10", "J", "Q"],
    };
  });
  const bannerRibbon = el("div", "cs-banner-ribbon");
  bannerRibbon.hidden = true;
  cabinet.append(reelsGrid, bannerRibbon);

  const rightWing = el("div", "cs-wing");
  const waysRightBtn = button("", openPaytableModal);
  waysRightBtn.className = "cs-ways-btn";
  waysRightBtn.setAttribute("aria-label", "243 Ways");
  waysRightBtn.append(imgEl("cs_assets/cs_ways_right.png", "243"));

  const turboBtn = button("", () => {
    turboMode = !turboMode;
    turboBtn.classList.toggle("is-active", turboMode);
    playCsSfx("cs_sfx_turbo", 0.95, 40);
    showToast(turboMode ? "TURBO ON" : "TURBO OFF");
  });
  turboBtn.className = "cs-side-btn cs-turbo-btn";
  turboBtn.setAttribute("aria-label", tr("TURBO"));
  turboBtn.append(imgEl("cs_assets/cs_btn_turbo.png", "TURBO"), el("span", "cs-turbo-lbl", tr("TURBO")));
  rightWing.append(el("div", "cs-wing-spacer"), waysRightBtn, turboBtn);

  stage.append(leftWing, cabinet, rightWing);

  // Bottom Console
  const bottomBar = el("footer", "cs-bottombar");
  const betConsole = el("div", "cs-bet-console");
  const minusBtn = button("", () => stepBet(-1));
  minusBtn.className = "cs-step-btn";
  minusBtn.setAttribute("aria-label", "Decrease Bet");
  minusBtn.append(imgEl("cs_assets/cs_btn_minus.png", "-"));

  const betReadout = el("div", "cs-bet-readout");
  const betMidEl = el("div", "cs-bet-mid", "0.01x243");
  const betAmtEl = el("div", "cs-bet-amt", "₹2.43");
  betReadout.append(el("div", "cs-bet-top", tr("TOTAL BET")), betMidEl, betAmtEl);

  const plusBtn = button("", () => stepBet(1));
  plusBtn.className = "cs-step-btn";
  plusBtn.setAttribute("aria-label", "Increase Bet");
  plusBtn.append(imgEl("cs_assets/cs_btn_plus.png", "+"));
  betConsole.append(minusBtn, betReadout, plusBtn);

  const marquee = el("div", "cs-marquee");
  const marqueeLbl = el("span", "cs-marquee-lbl", tr("GOOD LUCK"));
  const marqueeAmt = el("strong", "cs-marquee-amt", "");
  marqueeAmt.hidden = true;
  marquee.append(marqueeLbl, marqueeAmt);

  const spinBtn = button("", () => {});
  spinBtn.className = "cs-spin-btn";
  const spinIcoEl = el("span", "cs-spin-ico", "↻");
  const spinMainEl = el("strong", "", tr("SPIN"));
  const spinSubEl = el("small", "", tr("HOLD FOR AUTO"));
  const spinTxtWrap = el("div", "cs-spin-txt");
  spinTxtWrap.append(spinMainEl, spinSubEl);
  spinBtn.append(spinIcoEl, spinTxtWrap);

  bottomBar.append(betConsole, marquee, spinBtn);

  // Overlays: Canvas Particles, Big Win, Modals, Toast
  const fxCanvas = document.createElement("canvas");
  fxCanvas.className = "cs-fx-canvas";
  const particles = [];

  const bigWinEl = el("div", "cs-bigwin");
  bigWinEl.hidden = true;
  const bigWinCard = el("div", "cs-bigwin-card");
  const bigWinTitleEl = el("div", "cs-bigwin-title", tr("BIG WIN!"));
  const bigWinAmtEl = el("div", "cs-bigwin-amt", "₹0.00");
  bigWinCard.append(bigWinTitleEl, bigWinAmtEl);
  bigWinEl.append(bigWinCard);

  const overlay = el("div", "cs-overlay");
  overlay.hidden = true;
  const modalBox = el("div", "cs-modal");
  overlay.append(modalBox);
  const toastEl = el("div", "cs-toast", "");
  toastEl.hidden = true;

  shell.append(topBar, stage, bottomBar, fxCanvas, bigWinEl, overlay, toastEl);
  hubScreen.replaceChildren(shell);
  hubScreen.hidden = false;

  const currentDenom = () => CS_BET_DENOMS[betIdx];
  const baseTotalBet = () => Math.round(currentDenom() * 243 * 100) / 100;
  const effectiveSpinCost = () => Math.round(baseTotalBet() * (exActive ? 1.5 : 1) * 100) / 100;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    after(() => { if (toastEl.textContent === msg) toastEl.hidden = true; }, 1900);
  }

  function stepBet(delta) {
    if (spinning || freeSpinsLeft > 0) return;
    const next = Math.max(0, Math.min(CS_BET_DENOMS.length - 1, betIdx + delta));
    if (next === betIdx) return;
    betIdx = next;
    playCsSfx("cs_sfx_click", 0.9, 25);
    syncControls();
  }

  function syncControls() {
    const freeMode = freeSpinsLeft > 0;
    const cost = effectiveSpinCost();
    betMidEl.textContent = `${currentDenom()}x243${exActive ? " · EX1" : ""}`;
    betAmtEl.textContent = `₹${fmtMoney(cost)}`;
    minusBtn.disabled = spinning || freeMode || betIdx <= 0;
    plusBtn.disabled = spinning || freeMode || betIdx >= CS_BET_DENOMS.length - 1;
    balValEl.textContent = `₹ ${formatTpAmount(totalRs())}`;
    bonusPctEl.textContent = `${cashbackPct.toFixed(1)}%`;
    exBtn.classList.toggle("is-active", exActive);
    exTag.textContent = exActive ? "ON" : (wallet.deposit > 0 ? "EX1" : "VIP");
    cabinet.classList.toggle("is-free", freeMode);
    fireballHud.hidden = !freeMode;
    fireballHudVal.textContent = `₹${fmtMoney(fireballPot)}`;

    spinBtn.classList.remove("is-stop", "is-auto", "is-free");
    if (spinning) {
      spinBtn.classList.add("is-stop");
      spinIcoEl.textContent = "■";
      spinMainEl.textContent = tr("STOP");
      spinSubEl.textContent = freeMode ? `${freeSpinsLeft}/${freeSpinsTotal} FREE` : "";
    } else if (freeMode) {
      spinBtn.classList.add("is-free");
      spinIcoEl.textContent = "🔥";
      spinMainEl.textContent = tr("FREE SPINS");
      spinSubEl.textContent = `${freeSpinsLeft}/${freeSpinsTotal}`;
    } else if (autoMode) {
      spinBtn.classList.add("is-auto");
      spinIcoEl.textContent = "❚❚";
      spinMainEl.textContent = tr("AUTO");
      spinSubEl.textContent = tr("STOP");
    } else {
      spinIcoEl.textContent = "↻";
      spinMainEl.textContent = tr("SPIN");
      spinSubEl.textContent = tr("HOLD FOR AUTO");
    }
    renderPoints();
  }

  function makeCellEl(sym, mult = 1, isWin = false) {
    const cell = el("div", "cs-cell");
    if (isWin) cell.classList.add("is-win");
    const info = CS_SYM_MAP[sym] || CS_SYM_MAP["10"];
    cell.append(imgEl(info.img, info.name, "cs-sym-img"));
    if (sym === "wild" && mult === 2) {
      cell.append(el("span", "cs-cell-badge", "2X"));
    } else if (sym === "fireball") {
      cell.append(el("span", "cs-fire-val", `₹${fmtMoney(fireballPot || baseTotalBet() * 2)}`));
    }
    return cell;
  }

  function renderIdleColumn(c, winCells = null) {
    const r = reels[c];
    r.colEl.classList.remove("is-spinning", "is-golden");
    r.stripEl.style.transform = "translate3d(0,0,0)";
    const frag = document.createDocumentFragment();
    for (let row = 0; row < 3; row++) {
      frag.append(makeCellEl(activeGrid[c][row], activeMults[c][row], winCells?.has(`${c},${row}`)));
    }
    r.stripEl.replaceChildren(frag);
  }

  function renderAllIdle(winCells = null) {
    cabinet.classList.toggle("has-win", Boolean(winCells && winCells.size > 0));
    for (let c = 0; c < 5; c++) renderIdleColumn(c, winCells);
  }

  function pickWeightedSym(col, freeMode) {
    const weights = Object.entries(CS_BASE_WEIGHTS).map(([id, base]) => {
      let w = base;
      if (id === "wild") w = col === 0 ? 0 : (exActive || freeMode ? base * 1.9 : base);
      if (id === "trophy") w = exActive ? base * 1.65 : base;
      if (id === "fireball") w = freeMode ? (col >= 1 && col <= 3 ? 8.5 : 5.5) : 0;
      return [id, w];
    });
    const sum = weights.reduce((a, [, w]) => a + w, 0);
    let roll = Math.random() * sum;
    for (const [id, w] of weights) {
      roll -= w;
      if (roll <= 0) return id;
    }
    return "10";
  }

  function buildSpinOutcome(freeMode) {
    const grid = Array.from({ length: 5 }, (_, c) =>
      Array.from({ length: 3 }, () => pickWeightedSym(c, freeMode))
    );
    const multGrid = Array.from({ length: 5 }, () => [1, 1, 1]);

    // Ensure max 1 trophy per reel column cleanly (matching real slot strips)
    for (let c = 0; c < 5; c++) {
      let seenTrophy = false;
      for (let r = 0; r < 3; r++) {
        if (grid[c][r] === "trophy") {
          if (seenTrophy) grid[c][r] = CS_REGULAR_IDS[Math.floor(Math.random() * 5)];
          seenTrophy = true;
        }
        if (grid[c][r] === "wild" && (freeMode || exActive || Math.random() < 0.25)) {
          multGrid[c][r] = 2;
        }
      }
    }

    // Golden Reel / Wild Reel Feature (stacks full WILD column on reel 2, 3, or 4!)
    let goldenCol = -1;
    const goldenChance = freeMode ? 0.26 : (exActive ? 0.18 : 0.11);
    if (Math.random() < goldenChance) {
      goldenCol = [1, 2, 3][Math.floor(Math.random() * 3)];
      for (let r = 0; r < 3; r++) {
        grid[goldenCol][r] = "wild";
        multGrid[goldenCol][r] = r === 1 || freeMode ? 2 : 1;
      }
    }

    const evalRes = csEvaluateWays(grid, multGrid, currentDenom(), baseTotalBet(), freeMode, fireballPot);
    return { grid, multGrid, goldenCol, ...evalRes };
  }

  function spawnFxBurst(count = 46, coins = true) {
    const w = fxCanvas.width = Math.max(320, shell.clientWidth || 800);
    const h = fxCanvas.height = Math.max(200, shell.clientHeight || 400);
    for (let i = 0; i < count; i++) {
      particles.push({
        kind: coins && i % 3 !== 0 ? "coin" : "confetti",
        x: w * (0.2 + Math.random() * 0.6),
        y: h * (0.35 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 9.5,
        vy: -5.5 - Math.random() * 7.5,
        g: 0.24 + Math.random() * 0.08,
        size: coins && i % 3 !== 0 ? 11 + Math.random() * 6 : 6 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        color: ["#fde047", "#f97316", "#ec4899", "#38bdf8", "#4ade80"][i % 5],
        life: 1,
      });
    }
  }

  function drawParticles() {
    if (!particles.length) return;
    const ctx = fxCanvas.getContext?.("2d");
    if (!ctx) { particles.length = 0; return; }
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.011;
      if (p.life <= 0 || p.y > h + 30) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.kind === "coin") {
        const sx = Math.cos(p.rot * 2.2);
        ctx.scale(Math.max(0.22, Math.abs(sx)), 1);
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#b45309";
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
      }
      ctx.restore();
    }
    if (!particles.length) ctx.clearRect(0, 0, w, h);
  }

  function showBigWinBanner(amount, label = tr("BIG WIN!"), onDone = () => {}) {
    bigWinTitleEl.textContent = label;
    bigWinAmtEl.textContent = "₹0.00";
    bigWinEl.hidden = false;
    spawnFxBurst(64, true);
    playCsSfx("cs_sfx_big_win", 1.05, 100);
    const startT = performance.now();
    const countMs = 1350;
    let closed = false;
    const finishBanner = () => {
      if (closed) return;
      closed = true;
      bigWinEl.hidden = true;
      bigWinEl.onclick = null;
      onDone();
    };
    bigWinEl.onclick = finishBanner;
    const tickCount = () => {
      if (!alive || closed) return;
      const t = Math.min(1, (performance.now() - startT) / countMs);
      bigWinAmtEl.textContent = `₹${fmtMoney(amount * (1 - (1 - t) * (1 - t)))}`;
      if (t < 1) after(tickCount, 30);
      else {
        bigWinAmtEl.textContent = `₹${fmtMoney(amount)}`;
        after(finishBanner, turboMode ? 750 : 1200);
      }
    };
    tickCount();
  }

  function showBannerRibbon(text, ms = 1200) {
    bannerRibbon.textContent = text;
    bannerRibbon.hidden = false;
    after(() => { if (bannerRibbon.textContent === text) bannerRibbon.hidden = true; }, ms);
  }

  function startBrakingReel(c) {
    const r = reels[c];
    if (r.state === "idle" || r.state === "braking" || !pendingOutcome) return;
    r.state = "braking";
    r.brakeStart = performance.now();
    r.brakeDur = turboMode ? 140 : 230;
    r.yPct = -50;
    const frag = document.createDocumentFragment();
    for (let row = 0; row < 3; row++) {
      frag.append(makeCellEl(pendingOutcome.grid[c][row], pendingOutcome.multGrid[c][row], false));
    }
    for (let row = 0; row < 3; row++) {
      frag.append(makeCellEl(r.loopSyms[row], 1, false));
    }
    r.stripEl.replaceChildren(frag);
    r.stripEl.style.transform = "translate3d(0,-50%,0)";
  }

  function settleSpin() {
    if (!spinning || !pendingOutcome) return;
    const res = pendingOutcome;
    pendingOutcome = null;
    spinning = false;
    activeGrid = res.grid;
    activeMults = res.multGrid;
    renderAllIdle(res.winCells);

    const freeMode = freeSpinsLeft > 0;
    if (res.totalWin > 0) {
      wallet.cash = Math.round((wallet.cash + res.totalWin) * 100) / 100;
      saveWallet();
      if (freeMode) freeTotalWin = Math.round((freeTotalWin + res.totalWin) * 100) / 100;
      marquee.classList.add("is-win");
      marqueeLbl.textContent = res.fireballHits > 0 ? tr("FIREBALL WIN!") : tr("TOTAL WIN");
      marqueeAmt.textContent = `₹ ${fmtMoney(res.totalWin)}`;
      marqueeAmt.hidden = false;

      if (res.fireballHits > 0) {
        fireballHud.classList.remove("is-burst");
        void fireballHud.offsetWidth;
        fireballHud.classList.add("is-burst");
        playCsSfx("cs_sfx_fireball", 1.05, 80);
      } else if (res.hasWildHit || res.goldenCol >= 0) {
        playCsSfx("cs_sfx_wild_hit", 1.0, 80);
      } else {
        playCsSfx("cs_sfx_win", 1.0, 80);
      }
    } else {
      marquee.classList.remove("is-win");
      marqueeLbl.textContent = tr("GOOD LUCK");
      marqueeAmt.hidden = true;
    }

    syncControls();

    const afterWinUi = () => {
      if (!alive) return;
      // Triggered 5 Free Games!
      if (res.triggeredFree > 0 && !freeMode) {
        fireballPot = Math.max(Math.round(baseTotalBet() * 2 * 100) / 100, res.totalWin);
        freeTotalWin = 0;
        openFreeGamesIntro(res.triggeredFree, fireballPot);
        return;
      }
      // Retriggered extra spins inside Free Games
      if (res.triggeredFree > 0 && freeMode) {
        freeSpinsLeft += res.triggeredFree;
        freeSpinsTotal += res.triggeredFree;
        showBannerRibbon(`+${res.triggeredFree} ${tr("FREE SPINS")}!`, 1400);
        syncControls();
      }
      if (freeMode) {
        freeSpinsLeft -= 1;
        syncControls();
        if (freeSpinsLeft <= 0) {
          after(openFreeSummaryModal, 750);
          return;
        }
        after(() => triggerSpin(), turboMode ? 480 : 880);
        return;
      }
      if (autoMode && totalRs() >= effectiveSpinCost()) {
        after(() => triggerSpin(), turboMode ? 360 : 720);
      } else if (autoMode) {
        autoMode = false;
        syncControls();
      }
    };

    const bigThreshold = Math.max(effectiveSpinCost() * 6, 15);
    if (res.totalWin >= bigThreshold || res.fireballHits > 0) {
      const lbl = res.totalWin >= effectiveSpinCost() * 20 ? "MEGA WIN!" : (res.fireballHits > 0 ? "FIREBALL BIG WIN!" : tr("BIG WIN!"));
      showBigWinBanner(res.totalWin, lbl, afterWinUi);
    } else {
      if (res.totalWin > 0) spawnFxBurst(22, false);
      afterWinUi();
    }
  }

  function stepFrame(now) {
    if (!alive) return;
    if (spinning && pendingOutcome) {
      let allDone = true;
      for (let c = 0; c < 5; c++) {
        const r = reels[c];
        if (r.state === "spin") {
          allDone = false;
          if (now >= r.stopAt) {
            startBrakingReel(c);
          } else {
            r.yPct += (turboMode ? 3.9 : 2.55);
            if (r.yPct >= 0) r.yPct -= 50;
            r.stripEl.style.transform = `translate3d(0,${r.yPct.toFixed(2)}%,0)`;
          }
        } else if (r.state === "braking") {
          allDone = false;
          const t = Math.min(1, (now - r.brakeStart) / r.brakeDur);
          const ease = 1 - Math.pow(1 - t, 3);
          r.stripEl.style.transform = `translate3d(0,${(-50 * (1 - ease)).toFixed(2)}%,0)`;
          if (t >= 1) {
            r.state = "idle";
            r.colEl.classList.remove("is-spinning", "is-golden");
            r.colEl.classList.add("is-slam");
            after(() => r.colEl.classList.remove("is-slam"), 220);
            r.stripEl.style.transform = "translate3d(0,0,0)";
            const frag = document.createDocumentFragment();
            for (let row = 0; row < 3; row++) {
              frag.append(makeCellEl(pendingOutcome.grid[c][row], pendingOutcome.multGrid[c][row], false));
            }
            r.stripEl.replaceChildren(frag);
            playCsSfx("cs_sfx_reel_stop", 0.9, 30);
          }
        }
      }
      if (allDone) settleSpin();
    }
    drawParticles();
    rafId = requestAnimationFrame(stepFrame);
  }
  if (typeof requestAnimationFrame === "function") {
    rafId = requestAnimationFrame(stepFrame);
  }

  function triggerSpin() {
    if (!alive || !overlay.hidden || !bigWinEl.hidden) return;
    if (spinning) {
      // SLAM STOP all reels immediately!
      for (let c = 0; c < 5; c++) {
        if (reels[c].state === "spin") {
          reels[c].stopAt = performance.now();
          startBrakingReel(c);
          reels[c].brakeDur = 75;
        }
      }
      return;
    }

    const freeMode = freeSpinsLeft > 0;
    const cost = freeMode ? 0 : effectiveSpinCost();
    if (!freeMode && totalRs() < cost) {
      autoMode = false;
      showToast(tr("Insufficient cash!"));
      syncControls();
      return;
    }

    if (cost > 0) {
      wallet.cash = Math.round((wallet.cash - cost) * 100) / 100;
      cashbackPct = Math.min(100, Math.round((cashbackPct + cost * 0.05) * 10) / 10);
      saveWallet();
    }

    cabinet.classList.remove("has-win");
    marquee.classList.remove("is-win");
    marqueeLbl.textContent = freeMode ? `${tr("FREE SPINS")} ${freeSpinsLeft}/${freeSpinsTotal}` : tr("GOOD LUCK");
    marqueeAmt.hidden = true;

    pendingOutcome = buildSpinOutcome(freeMode);
    spinning = true;
    playCsSfx("cs_sfx_spin_start", 0.95, 50);

    const baseNow = performance.now();
    const stepMs = turboMode ? 85 : 165;
    const startMs = turboMode ? 190 : 440;
    let extraDelay = 0;
    for (let c = 0; c < 5; c++) {
      const r = reels[c];
      r.isGolden = pendingOutcome.goldenCol === c;
      if (r.isGolden) extraDelay += turboMode ? 320 : 720;
      r.stopAt = baseNow + startMs + c * stepMs + (r.isGolden ? extraDelay : extraDelay * 0.55);
      r.state = "spin";
      r.yPct = -50;
      r.loopSyms = [pickWeightedSym(c, freeMode), pickWeightedSym(c, freeMode), pickWeightedSym(c, freeMode)];
      const frag = document.createDocumentFragment();
      [...r.loopSyms, ...r.loopSyms].forEach(s => frag.append(makeCellEl(s, 1, false)));
      r.stripEl.replaceChildren(frag);
      r.colEl.classList.add("is-spinning");
      r.colEl.classList.toggle("is-golden", r.isGolden);
    }
    if (pendingOutcome.goldenCol >= 0) {
      showBannerRibbon("GOLDEN WILD REEL!", turboMode ? 700 : 1250);
      playCsSfx("cs_sfx_wild_reel", 1.0, 100);
    }
    syncControls();
  }

  // Spin Button Hold-for-Auto + Tap Spin/Stop
  let holdTimer = 0;
  let heldAuto = false;
  spinBtn.onpointerdown = () => {
    heldAuto = false;
    clearTimeout(holdTimer);
    if (!spinning && freeSpinsLeft <= 0 && !autoMode) {
      holdTimer = setTimeout(() => {
        heldAuto = true;
        autoMode = true;
        showToast("AUTO SPIN ON");
        triggerSpin();
      }, 520);
    }
  };
  spinBtn.onpointerup = spinBtn.onpointercancel = spinBtn.onpointerleave = () => clearTimeout(holdTimer);
  spinBtn.onclick = () => {
    clearTimeout(holdTimer);
    if (heldAuto) { heldAuto = false; return; }
    if (autoMode && !spinning) {
      autoMode = false;
      syncControls();
      return;
    }
    triggerSpin();
  };

  function openCsModal(titleTxt, buildFn) {
    modalBox.replaceChildren();
    const head = el("div", "cs-modal-head");
    const closeX = button("✕", () => { overlay.hidden = true; });
    closeX.className = "cs-modal-close";
    closeX.setAttribute("aria-label", tr("Close"));
    head.append(el("h3", "", titleTxt), closeX);
    const body = el("div", "cs-modal-body");
    buildFn(body);
    modalBox.append(head, body);
    overlay.hidden = false;
  }

  function handleExClick(event) {
    if (freeSpinsLeft > 0 || spinning) return;
    if (event?.target?.classList?.contains("cs-ex-q")) {
      openVipModal(true);
      return;
    }
    if (wallet.deposit > 0) {
      exActive = !exActive;
      syncControls();
      showToast(exActive ? "EX1 SUPER WILD ACTIVE (1.5x Bet)" : "EX1 OFF");
      return;
    }
    openVipModal(false);
  }

  function openVipModal(infoOnly) {
    openCsModal("EX1 SUPER WILD VIP", body => {
      const card = el("div", "cs-vip-card");
      const msg = wallet.deposit > 0
        ? "VIP Unlocked! EX1 doubles Wild & Scatter odds + 2x Wild Multipliers (costs 1.5x Bet)."
        : `${tr("Only VIP player can use this feature")} — ${tr("Add any amount of cash to become a VIP player")}.`;
      card.append(imgEl("cs_assets/cs_btn_ex.png", "EX1"), el("p", "", msg));
      if (wallet.deposit <= 0) {
        const goCash = button(tr("Add Cash"), () => {
          overlay.hidden = true;
          setHrBgm("");
          openAddCashScreen(100, openCricketStarArena);
        });
        goCash.className = "cs-cta-btn";
        card.append(goCash);
      } else if (!infoOnly) {
        const toggleBtn = button(exActive ? "DISABLE EX1" : "ACTIVATE EX1", () => {
          exActive = !exActive;
          overlay.hidden = true;
          syncControls();
        });
        toggleBtn.className = "cs-cta-btn cs-cta-green";
        card.append(toggleBtn);
      }
      body.append(card);
    });
  }

  function openBonusModal() {
    openCsModal(tr("Bonus"), body => {
      const card = el("div", "cs-vip-card");
      card.append(
        imgEl("cs_assets/cs_btn_bonus.png", tr("Bonus")),
        el("p", "", `${tr("Cashback")}: ${cashbackPct.toFixed(1)}% · Earned ₹5`),
        button(tr("Close"), () => { overlay.hidden = true; }, true)
      );
      card.lastChild.className = "cs-cta-btn";
      body.append(card);
    });
  }

  function openPaytableModal() {
    openCsModal(tr("243 WAYS PAYTABLE"), body => {
      const gridEl = el("div", "cs-pay-grid");
      CS_REGULAR_IDS.slice().reverse().forEach(id => {
        const item = el("div", "cs-pay-item");
        const p = CS_PAYTABLE[id];
        const m = el("div", "cs-pay-meta");
        m.append(
          el("strong", "", CS_SYM_MAP[id].name.toUpperCase()),
          el("div", "", `5x: ${p[4]} · 4x: ${p[3]} · 3x: ${p[2]}`)
        );
        item.append(imgEl(CS_SYM_MAP[id].img, id), m);
        gridEl.append(item);
      });
      const rules = el("p", "", "WILD (2X) substitutes for all except Trophy & Fireball. 3+ Trophies trigger 5 FREE GAMES where Fireball symbols pay your stored Fireball Prize!");
      rules.style.cssText = "font-size:12px;color:#cbd5e1;margin-top:10px;line-height:1.4";
      body.append(gridEl, rules);
    });
  }

  function openFreeGamesIntro(count, pot) {
    playCsSfx("cs_sfx_free_start", 1.05, 100);
    setHrBgm("cs_bgm_free", true);
    const launch = () => {
      overlay.hidden = true;
      freeSpinsLeft = count;
      freeSpinsTotal = count;
      syncControls();
      after(() => triggerSpin(), 450);
    };
    openCsModal(tr("5 Free Games"), body => {
      const card = el("div", "cs-vip-card");
      const startBtn = button(tr("START"), launch);
      startBtn.className = "cs-cta-btn cs-cta-green";
      card.append(
        imgEl("cs_assets/cs_sym_trophy.png", "Trophy"),
        el("strong", "", `${count} ${tr("FREE SPINS")} WON!`),
        el("p", "", `Trigger Prize transferred to Fireball Pot: ₹${fmtMoney(pot)}. Every Fireball during Free Spins pays ₹${fmtMoney(pot)}!`),
        startBtn
      );
      body.append(card);
    });
    if (autoMode) after(() => { if (!overlay.hidden && freeSpinsLeft === 0) launch(); }, 1800);
  }

  function openFreeSummaryModal() {
    setHrBgm("cs_bgm_main", true);
    openCsModal("FREE GAMES COMPLETE!", body => {
      const card = el("div", "cs-vip-card");
      const ok = button("COLLECT", () => {
        overlay.hidden = true;
        fireballPot = 0;
        syncControls();
        if (autoMode) after(() => triggerSpin(), 650);
      });
      ok.className = "cs-cta-btn";
      card.append(
        imgEl("cs_assets/cs_sym_fireball.png", "Fireball"),
        el("strong", "", `TOTAL WIN: ₹${fmtMoney(freeTotalWin)}`),
        el("p", "", "Returning to Stadium Base Game."),
        ok
      );
      body.append(card);
    });
    if (autoMode) after(() => {
      if (!overlay.hidden && freeSpinsLeft === 0) {
        overlay.hidden = true;
        fireballPot = 0;
        syncControls();
        after(() => triggerSpin(), 650);
      }
    }, 2000);
  }

  hubCleanup = () => {
    alive = false;
    if (rafId && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
    while (timers.length) clearTimeout(timers.pop());
    clearTimeout(holdTimer);
    if (spinning && pendingOutcome && pendingOutcome.totalWin > 0) {
      wallet.cash = Math.round((wallet.cash + pendingOutcome.totalWin) * 100) / 100;
      saveWallet();
      pendingOutcome = null;
    }
    setHrBgm("");
  };

  renderAllIdle();
  syncControls();
  setHrBgm("cs_bgm_main", true);
}

const RR_WHEEL_SEQ = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
  5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];
const RR_RED_NUMS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

function rrNumColor(n) {
  if (n === 0) return "grn";
  return RR_RED_NUMS.has(n) ? "red" : "blk";
}

function rrWinReturnMult(betKey, winNum) {
  if (betKey.startsWith("n")) return Number(betKey.slice(1)) === winNum ? 36 : 0;
  if (winNum === 0) return 0;
  if (betKey === "red") return RR_RED_NUMS.has(winNum) ? 2 : 0;
  if (betKey === "black") return !RR_RED_NUMS.has(winNum) ? 2 : 0;
  if (betKey === "even") return winNum % 2 === 0 ? 2 : 0;
  if (betKey === "odd") return winNum % 2 === 1 ? 2 : 0;
  if (betKey === "low") return winNum >= 1 && winNum <= 18 ? 2 : 0;
  if (betKey === "high") return winNum >= 19 && winNum <= 36 ? 2 : 0;
  if (betKey === "d1") return winNum >= 1 && winNum <= 12 ? 3 : 0;
  if (betKey === "d2") return winNum >= 13 && winNum <= 24 ? 3 : 0;
  if (betKey === "d3") return winNum >= 25 && winNum <= 36 ? 3 : 0;
  if (betKey === "col1") return winNum % 3 === 1 ? 3 : 0;
  if (betKey === "col2") return winNum % 3 === 2 ? 3 : 0;
  if (betKey === "col3") return winNum % 3 === 0 ? 3 : 0;
  return 0;
}

function openRoyalRouletteArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-royalroulette";
  inGameMusic = true;
  preloadRrAudio();

  const RR_CHIPS = [
    { val: 10, lbl: "10", img: "rr_assets/rr_chip_10.png" },
    { val: 50, lbl: "50", img: "rr_assets/rr_chip_50.png" },
    { val: 100, lbl: "100", img: "rr_assets/rr_chip_100.png" },
    { val: 500, lbl: "500", img: "rr_assets/rr_chip_500.png" },
    { val: 1000, lbl: "1K", img: "rr_assets/rr_chip_1k.png" },
    { val: 5000, lbl: "5K", img: "rr_assets/rr_chip_5k.png" },
    { val: 10000, lbl: "10K", img: "rr_assets/rr_chip_10k.png" },
  ];
  const chipImgFor = amt => {
    for (let i = RR_CHIPS.length - 1; i >= 0; i--) {
      if (amt >= RR_CHIPS[i].val) return RR_CHIPS[i].img;
    }
    return RR_CHIPS[0].img;
  };
  const imgEl = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src;
    im.alt = alt;
    im.draggable = false;
    if (cls) im.className = cls;
    return im;
  };
  const fmtMoney = n => {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return v % 1 === 0 ? v.toLocaleString("en-IN") : v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const fmtCompact = n => {
    if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
    return String(Math.round(n));
  };

  let alive = true;
  let rafId = 0;
  const timers = [];
  const intervals = [];
  const after = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
  const every = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); intervals.push(id); return id; };

  const bots = [
    { name: "Anaya_28", av: "rr_assets/rr_av_1.png", bal: 192340, crown: true, bets: {} },
    { name: "Rohit_09", av: "rr_assets/rr_av_2.png", bal: 76800, crown: false, bets: {} },
    { name: "Sana_77", av: "rr_assets/rr_av_3.png", bal: 58620, crown: false, bets: {} },
    { name: "Karan_21", av: "rr_assets/rr_av_4.png", bal: 43500, crown: false, bets: {} },
  ];

  let history = [32, 0, 17, 25, 6, 36, 11, 30];
  let selectedChip = 100;
  let autoSpin = false;
  let phase = "betting";
  let countdown = 15;
  let myBets = {};
  let botBets = {};
  let betUndoStack = [];
  let lastRoundBets = {};

  let rotorAngle = 0;
  let ballAngle = -Math.PI / 2;
  let ballRadiusFrac = 0.78;
  let spinPlan = null;
  let winHighlightNum = -1;
  let spinLoopNodes = [];

  function stopSpinLoops() {
    while (spinLoopNodes.length) {
      const n = spinLoopNodes.pop();
      try { n.stop(); n.disconnect(); } catch {}
    }
  }
  function startLoopSfx(key, volScale = 0.75) {
    if (!soundVolume || document.hidden || !window.AudioContext || !audio) return;
    const buf = hrWavBuffers.get(key);
    if (!buf) { ensureHrClipLoaded(key); return; }
    try {
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const src = audio.createBufferSource();
      const gain = audio.createGain();
      src.buffer = buf;
      src.loop = true;
      gain.gain.setValueAtTime(Math.min(0.85, Math.max(0.05, (soundVolume / 100) * volScale)), audio.currentTime);
      src.connect(gain).connect(audio.destination);
      src.start(audio.currentTime);
      spinLoopNodes.push(src);
    } catch {}
  }

  const shell = el("section", "rr-shell");
  shell.setAttribute("aria-label", tr("Royal Roulette"));

  // Top Bar
  const topBar = el("header", "rr-topbar");
  const topLeft = el("div", "rr-top-left");
  const backBtn = button("‹", closeHubScreen);
  backBtn.className = "rr-back-btn";
  backBtn.setAttribute("aria-label", tr("Back"));

  const profPill = el("div", "rr-prof-pill");
  const profAv = imgEl(profile?.photo || "rr_assets/rr_av_self.png", "Player", "rr-prof-av");
  const profMeta = el("div", "rr-prof-meta");
  profMeta.append(el("strong", "", profile?.name || "player_7XK3B"), el("span", "rr-vip-tag", "👑 VIP 2"));
  profPill.append(profAv, profMeta);

  const balPill = el("div", "rr-bal-pill");
  const balValEl = el("span", "rr-bal-val", `₹ ${formatTpAmount(totalRs())}`);
  balValEl.id = "rr-wallet-bal";
  const addBtn = button("", () => {
    setHrBgm("");
    openAddCashScreen(500, openRoyalRouletteArena);
  });
  addBtn.className = "rr-add-btn";
  addBtn.setAttribute("aria-label", tr("Add Cash"));
  addBtn.append(imgEl("rr_assets/rr_btn_add.png", "+"));
  balPill.append(imgEl("rr_assets/rr_chip_10k.png", "₹", "rr-bal-coin"), balValEl, addBtn);
  topLeft.append(backBtn, profPill, balPill);

  const logoWrap = el("div", "rr-logo-wrap");
  logoWrap.append(imgEl("rr_assets/rr_logo.png", "Royal Roulette", "rr-logo-img"));

  const topRight = el("div", "rr-top-right");
  const navItems = [
    ["Bonus", "rr_assets/rr_ico_bonus.png", openBonusModal],
    ["Leaderboard", "rr_assets/rr_ico_leaderboard.png", openLeaderboardModal],
    ["History", "rr_assets/rr_ico_history.png", openHistoryModal],
    ["Rules", "rr_assets/rr_ico_rules.png", openRulesModal],
    ["Sound", "rr_assets/rr_ico_menu.png", () => {
      soundVolume = soundVolume ? 0 : 80;
      musicVolume = musicVolume ? 0 : 80;
      store("codexmaster-sound", soundVolume);
      store("codexmaster-music", musicVolume);
      syncMusic();
      showToast(soundVolume ? "Audio ON" : "Audio Muted");
    }],
  ];
  navItems.forEach(([lbl, ico, fn]) => {
    const b = button("", fn);
    b.className = "rr-nav-btn";
    b.setAttribute("aria-label", tr(lbl));
    b.append(imgEl(ico, tr(lbl)), el("span", "", tr(lbl)));
    topRight.append(b);
  });
  topBar.append(topLeft, logoWrap, topRight);

  // Body (Left Bots Rail | Center Wheel | Right Betting Desk)
  const bodyEl = el("div", "rr-body");
  const playersRail = el("aside", "rr-players-rail");
  const onlineBtn = button("", openOnlineModal);
  onlineBtn.className = "rr-online-btn";
  onlineBtn.append(el("span", "rr-online-dot"), el("span", "", `${tr("Online")} 1,284`));

  const botsCol = el("div", "rr-bots-col");
  const botDom = bots.map(bot => {
    const card = el("div", "rr-bot-card");
    const avWrap = el("div", "rr-bot-av-wrap");
    avWrap.append(imgEl(bot.av, bot.name));
    if (bot.crown) avWrap.append(el("span", "rr-bot-crown", "👑"));
    const nm = el("div", "rr-bot-name", bot.name);
    const bal = el("div", "rr-bot-bal", `₹ ${bot.bal.toLocaleString("en-IN")}`);
    card.append(avWrap, nm, bal);
    botsCol.append(card);
    return { card, avWrap, bal };
  });
  const morePlayersBtn = button("▾", openOnlineModal);
  morePlayersBtn.className = "rr-more-players";
  playersRail.append(onlineBtn, botsCol, morePlayersBtn);

  // Wheel Stage
  const wheelStage = el("div", "rr-wheel-stage");
  const wheelCanvas = document.createElement("canvas");
  wheelCanvas.className = "rr-wheel-canvas";
  const wheelFullImg = typeof Image === "function" ? new Image() : null;
  if (wheelFullImg) wheelFullImg.src = "rr_assets/rr_wheel_full.png";
  const wheelHubImg = typeof Image === "function" ? new Image() : null;
  if (wheelHubImg) wheelHubImg.src = "rr_assets/rr_wheel_hub.png";
  wheelStage.append(
    wheelCanvas,
    imgEl("rr_assets/rr_wheel_bowl.png", "Wheel", "rr-wheel-bowl"),
    imgEl("rr_assets/rr_chip_stacks.png", "", "rr-wheel-stacks")
  );

  // Right Desk (Status + Results + Board)
  const desk = el("div", "rr-desk");
  const statusRow = el("div", "rr-status-row");
  const timerBanner = el("div", "rr-timer-banner");
  const clockRing = el("div", "rr-clock-ring");
  const svgNS = "http://www.w3.org/2000/svg";
  const ringSvg = document.createElementNS(svgNS, "svg");
  ringSvg.setAttribute("viewBox", "0 0 36 36");
  const ringBg = document.createElementNS(svgNS, "circle");
  ringBg.setAttribute("cx", "18"); ringBg.setAttribute("cy", "18"); ringBg.setAttribute("r", "15");
  ringBg.setAttribute("fill", "none"); ringBg.setAttribute("stroke", "rgba(255,255,255,.15)"); ringBg.setAttribute("stroke-width", "3");
  const ringFg = document.createElementNS(svgNS, "circle");
  ringFg.setAttribute("cx", "18"); ringFg.setAttribute("cy", "18"); ringFg.setAttribute("r", "15");
  ringFg.setAttribute("fill", "none"); ringFg.setAttribute("stroke", "#22c55e"); ringFg.setAttribute("stroke-width", "3");
  ringFg.setAttribute("stroke-dasharray", "94.25"); ringFg.setAttribute("stroke-dashoffset", "0");
  ringSvg.append(ringBg, ringFg);
  const clockTxt = el("div", "rr-clock-txt");
  const clockNumEl = el("strong", "", "15");
  clockTxt.append(clockNumEl, el("small", "", tr("Sec")));
  clockRing.append(ringSvg, clockTxt);

  const phaseMeta = el("div", "rr-phase-meta");
  const phaseLblEl = el("span", "rr-phase-lbl", tr("PLACE YOUR BETS"));
  const progTrack = el("div", "rr-prog-track");
  const progFill = el("div", "rr-prog-fill");
  progTrack.append(progFill);
  phaseMeta.append(phaseLblEl, progTrack);
  timerBanner.append(clockRing, phaseMeta);

  const resultsPill = button("", openHistoryModal);
  resultsPill.className = "rr-results-pill";
  resultsPill.setAttribute("aria-label", tr("History"));
  const resBallsEl = el("div", "rr-res-balls");
  resultsPill.append(el("span", "rr-res-title", "Last Results"), resBallsEl, el("span", "", "›"));
  statusRow.append(timerBanner, resultsPill);

  // Emerald Betting Board (exact white-line lock verified from 60411.jpg)
  const boardPanel = el("div", "rr-board-panel");
  const slotMap = new Map();
  function registerBetBtn(key, btn, l, t, w, h) {
    btn.style.left = l.toFixed(2) + "%";
    btn.style.top = t.toFixed(2) + "%";
    btn.style.width = w.toFixed(2) + "%";
    btn.style.height = h.toFixed(2) + "%";
    const chipsBox = el("div", "rr-cell-chips");
    btn.append(chipsBox);
    (slotMap.get(key) || (slotMap.set(key, []) && slotMap.get(key))).push({ btn, chipsBox });
    btn.addEventListener("click", () => placePlayerBet(key, btn));
    boardPanel.append(btn);
    return btn;
  }

  // Zero (0): 5.35% -> 48.85%
  const zeroBtn = button("0", () => {});
  zeroBtn.className = "rr-bet-cell c-grn";
  zeroBtn.setAttribute("data-bet", "n0");
  registerBetBtn("n0", zeroBtn, 2.60, 5.35, 8.75, 43.50);

  // Numbers 1..36 & 2-to-1 Columns: 3 rows x 14.50% = 43.50% (5.35% -> 48.85%)
  for (let row = 0; row < 3; row++) {
    const rowTop = 5.35 + row * 14.50;
    for (let col = 0; col < 12; col++) {
      const n = col * 3 + (3 - row);
      const b = button(String(n), () => {});
      b.className = `rr-bet-cell c-${rrNumColor(n)}`;
      b.setAttribute("data-bet", `n${n}`);
      registerBetBtn(`n${n}`, b, 11.35 + col * 6.55, rowTop, 6.55, 14.50);
    }
    const colKey = `col${3 - row}`;
    const colBtn = button("2 to 1", () => {});
    colBtn.className = "rr-bet-cell is-col";
    colBtn.setAttribute("data-bet", colKey);
    registerBetBtn(colKey, colBtn, 89.95, rowTop, 7.75, 14.50);
  }

  // Dozens (1st 12, 2nd 12, 3rd 12): 48.85% -> 59.65%
  [["d1", "1st 12"], ["d2", "2nd 12"], ["d3", "3rd 12"]].forEach(([k, lbl], idx) => {
    const b = button(lbl, () => {});
    b.className = "rr-bet-cell rr-doz-cell";
    b.setAttribute("data-bet", k);
    registerBetBtn(k, b, 11.35 + idx * 26.20, 48.85, 26.20, 10.80);
  });

  // Outside Bets (1-18, EVEN, RED, BLACK, ODD, 19-36): 59.65% -> 70.65%
  [
    ["low", "1 - 18", ""],
    ["even", "EVEN", ""],
    ["red", "", "is-red"],
    ["black", "", "is-blk"],
    ["odd", "ODD", ""],
    ["high", "19 - 36", ""],
  ].forEach(([k, lbl, dCls], idx) => {
    const b = button(lbl, () => {});
    b.className = "rr-bet-cell rr-out-cell";
    b.setAttribute("data-bet", k);
    if (dCls) b.append(el("span", `rr-diamond ${dCls}`));
    registerBetBtn(k, b, 11.35 + idx * 13.10, 59.65, 13.10, 11.00);
  });

  // Bottom 7 Quick-Bet Cards: 74.45% -> 94.60%
  ["red", "black", "n0", "even", "odd", "high", "low"].forEach((k, idx) => {
    const b = button("", () => {});
    b.className = "rr-bet-cell rr-qb-btn";
    b.setAttribute("data-bet", k);
    registerBetBtn(k, b, 3.30 + idx * 13.54, 74.45, 12.30, 20.15);
  });

  desk.append(statusRow, boardPanel);
  bodyEl.append(playersRail, wheelStage, desk);

  // Footer
  const footer = el("footer", "rr-footer");
  const totalBetBox = el("div", "rr-total-bet");
  const totalBetMeta = el("div", "rr-total-bet-meta");
  const totalBetValEl = el("strong", "", "₹ 0.00");
  totalBetMeta.append(el("small", "", tr("Total Bet")), totalBetValEl);
  totalBetBox.append(imgEl("rr_assets/rr_chip_10k.png", "₹", "rr-bal-coin"), totalBetMeta);

  const chipsBar = el("div", "rr-chips-bar");
  const prevChipBtn = button("‹", () => {
    const idx = Math.max(0, RR_CHIPS.findIndex(c => c.val === selectedChip) - 1);
    selectedChip = RR_CHIPS[idx].val;
    chipBtns.forEach(({ btn, val }) => btn.classList.toggle("is-selected", val === selectedChip));
    playCsSfx("rr_sfx_chip_select", 0.9, 30);
  });
  prevChipBtn.className = "rr-chip-nav";
  chipsBar.append(prevChipBtn);
  const chipBtns = RR_CHIPS.map(ch => {
    const b = button("", () => {
      selectedChip = ch.val;
      chipBtns.forEach(({ btn, val }) => btn.classList.toggle("is-selected", val === ch.val));
      playCsSfx("rr_sfx_chip_select", 0.9, 30);
    });
    b.className = "rr-chip-btn" + (ch.val === selectedChip ? " is-selected" : "");
    b.setAttribute("aria-label", `Chip ${ch.lbl}`);
    b.append(imgEl(ch.img, ch.lbl));
    chipsBar.append(b);
    return { btn: b, val: ch.val };
  });
  const nextChipBtn = button("›", () => {
    const idx = Math.min(RR_CHIPS.length - 1, RR_CHIPS.findIndex(c => c.val === selectedChip) + 1);
    selectedChip = RR_CHIPS[idx].val;
    chipBtns.forEach(({ btn, val }) => btn.classList.toggle("is-selected", val === selectedChip));
    playCsSfx("rr_sfx_chip_select", 0.9, 30);
  });
  nextChipBtn.className = "rr-chip-nav";
  chipsBar.append(nextChipBtn);

  const actionsBar = el("div", "rr-actions-bar");
  const doubleBtn = button("", doublePlayerBets);
  doubleBtn.className = "rr-act-btn";
  doubleBtn.setAttribute("aria-label", "Double Bets");
  doubleBtn.append(imgEl("rr_assets/rr_btn_double.png", "x2"));

  const undoBtn = button("", undoOrRebet);
  undoBtn.className = "rr-act-btn";
  undoBtn.setAttribute("aria-label", "Undo");
  undoBtn.append(imgEl("rr_assets/rr_btn_undo.png", "Undo"));

  const clearBtn = button("", clearPlayerBets);
  clearBtn.className = "rr-act-btn";
  clearBtn.setAttribute("aria-label", "Clear Bets");
  clearBtn.append(imgEl("rr_assets/rr_btn_clear.png", "Clear"));
  actionsBar.append(doubleBtn, undoBtn, clearBtn);

  const spinBtn = button("", () => {});
  spinBtn.className = "rr-spin-btn";
  const spinMainEl = el("strong", "", "↻ SPIN");
  const spinSubEl = el("small", "", tr("HOLD FOR AUTO SPIN"));
  spinBtn.append(spinMainEl, spinSubEl);

  footer.append(totalBetBox, chipsBar, actionsBar, spinBtn);

  // FX, Fly Layer, Result Banner, Modal, Toast
  const fxCanvas = document.createElement("canvas");
  fxCanvas.className = "rr-fx-canvas";
  const particles = [];
  const flyLayer = el("div", "rr-fly-layer");
  const resBanner = el("div", "rr-res-banner");
  resBanner.hidden = true;
  const overlay = el("div", "rr-overlay");
  overlay.hidden = true;
  const modalBox = el("div", "rr-modal");
  overlay.append(modalBox);
  const toastEl = el("div", "rr-toast", "");
  toastEl.hidden = true;

  shell.append(topBar, bodyEl, footer, fxCanvas, resBanner, overlay, toastEl, flyLayer);
  hubScreen.replaceChildren(shell);
  hubScreen.hidden = false;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    after(() => { if (toastEl.textContent === msg) toastEl.hidden = true; }, 1900);
  }

  function sumBets(mapObj) {
    let s = 0;
    for (const v of Object.values(mapObj)) s += v;
    return Math.round(s * 100) / 100;
  }

  function renderResultsBar() {
    resBallsEl.replaceChildren(...history.slice(0, 8).map((n, i) => {
      return el("span", `rr-res-ball c-${rrNumColor(n)}${i === 0 ? " is-new" : ""}`, String(n));
    }));
  }

  function renderSlotChips() {
    for (const [key, list] of slotMap.entries()) {
      const myAmt = myBets[key] || 0;
      const botAmt = botBets[key] || 0;
      const tot = myAmt + botAmt;
      list.forEach(({ btn, chipsBox }) => {
        btn.classList.toggle("is-my", myAmt > 0);
        if (tot <= 0) {
          chipsBox.replaceChildren();
          return;
        }
        const stack = el("div", "rr-cell-stack");
        stack.append(imgEl(chipImgFor(myAmt || botAmt), ""));
        if (tot >= 500) stack.append(imgEl(chipImgFor(tot / 2), ""));
        const lbl = el("span", `rr-cell-amt${myAmt > 0 ? "" : " is-bot"}`, fmtCompact(myAmt > 0 ? myAmt : tot));
        chipsBox.replaceChildren(stack, lbl);
      });
    }
  }

  function syncUi() {
    balValEl.textContent = `₹ ${formatTpAmount(totalRs())}`;
    totalBetValEl.textContent = `₹ ${fmtMoney(sumBets(myBets))}`;
    const locked = phase !== "betting";
    doubleBtn.disabled = locked || sumBets(myBets) <= 0;
    clearBtn.disabled = locked || sumBets(myBets) <= 0;
    undoBtn.disabled = locked;
    spinBtn.disabled = phase === "spinning" || phase === "payout";
    spinBtn.classList.toggle("is-auto", autoSpin);
    spinMainEl.textContent = autoSpin ? `↻ ${tr("AUTO SPIN")}` : "↻ SPIN";
    botDom.forEach((bd, idx) => {
      bd.bal.textContent = `₹ ${Math.round(bots[idx].bal).toLocaleString("en-IN")}`;
    });
    renderPoints();
  }

  function flyChip(fromEl, toEl, chipSrc) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fr = fromEl?.getBoundingClientRect?.();
    const trRect = toEl?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width * 0.5 - 11;
    const sy = fr.top + fr.height * 0.5 - 11;
    const ex = trRect.left + trRect.width * (0.35 + Math.random() * 0.3) - 11;
    const ey = trRect.top + trRect.height * (0.35 + Math.random() * 0.3) - 11;
    const tok = imgEl(chipSrc || "rr_assets/rr_chip_100.png", "", "rr-fly-chip");
    flyLayer.append(tok);
    const anim = tok.animate?.(
      [
        { transform: `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(1.05)`, opacity: 0.96 },
        { transform: `translate3d(${((sx + ex) * 0.5).toFixed(1)}px,${(Math.min(sy, ey) - 24).toFixed(1)}px,0) scale(1.18)`, opacity: 1, offset: 0.5 },
        { transform: `translate3d(${ex.toFixed(1)}px,${ey.toFixed(1)}px,0) scale(.72)`, opacity: 0.2 },
      ],
      { duration: 380, easing: "cubic-bezier(.22,.8,.36,1)", fill: "forwards" }
    );
    if (anim) anim.onfinish = () => tok.remove();
    else tok.remove();
  }

  function floatGain(parentEl, amount) {
    if (!parentEl || amount <= 0) return;
    const pop = el("div", "rr-pop-cash", `+₹${fmtCompact(amount)}`);
    parentEl.append(pop);
    after(() => pop.remove(), 1800);
  }

  function placePlayerBet(key, targetBtn) {
    if (phase !== "betting") {
      showToast(tr("NO MORE BETS"));
      return;
    }
    if (totalRs() < selectedChip) {
      showToast(tr("Insufficient cash!"));
      return;
    }
    wallet.cash = Math.round((wallet.cash - selectedChip) * 100) / 100;
    myBets[key] = (myBets[key] || 0) + selectedChip;
    betUndoStack.push({ key, amt: selectedChip });
    saveWallet();
    const chipOrigin = chipBtns.find(c => c.val === selectedChip)?.btn || balPill;
    flyChip(chipOrigin, targetBtn || slotMap.get(key)?.[0]?.btn, chipImgFor(selectedChip));
    playCsSfx("rr_sfx_chip_place", 0.92, 25);
    renderSlotChips();
    syncUi();
  }

  function doublePlayerBets() {
    if (phase !== "betting") return;
    const tot = sumBets(myBets);
    if (tot <= 0 || totalRs() < tot) {
      if (tot > 0) showToast(tr("Insufficient cash!"));
      return;
    }
    wallet.cash = Math.round((wallet.cash - tot) * 100) / 100;
    for (const [k, v] of Object.entries(myBets)) {
      myBets[k] = v * 2;
      betUndoStack.push({ key: k, amt: v });
    }
    saveWallet();
    playCsSfx("rr_sfx_chip_place", 1.0, 40);
    renderSlotChips();
    syncUi();
  }

  function clearPlayerBets() {
    if (phase !== "betting") return;
    const tot = sumBets(myBets);
    if (tot <= 0) return;
    wallet.cash = Math.round((wallet.cash + tot) * 100) / 100;
    myBets = {};
    betUndoStack = [];
    saveWallet();
    playCsSfx("rr_sfx_clear", 0.9, 50);
    renderSlotChips();
    syncUi();
  }

  function undoOrRebet() {
    if (phase !== "betting") return;
    if (betUndoStack.length > 0) {
      const last = betUndoStack.pop();
      myBets[last.key] = Math.max(0, (myBets[last.key] || 0) - last.amt);
      if (myBets[last.key] === 0) delete myBets[last.key];
      wallet.cash = Math.round((wallet.cash + last.amt) * 100) / 100;
      saveWallet();
      playCsSfx("rr_sfx_undo", 0.9, 40);
      renderSlotChips();
      syncUi();
      return;
    }
    const prevTot = sumBets(lastRoundBets);
    if (prevTot > 0 && totalRs() >= prevTot) {
      wallet.cash = Math.round((wallet.cash - prevTot) * 100) / 100;
      for (const [k, v] of Object.entries(lastRoundBets)) {
        myBets[k] = (myBets[k] || 0) + v;
        betUndoStack.push({ key: k, amt: v });
      }
      saveWallet();
      playCsSfx("rr_sfx_chip_place", 0.95, 40);
      renderSlotChips();
      syncUi();
    }
  }

  function spawnConfetti(count = 54) {
    const w = fxCanvas.width = Math.max(320, shell.clientWidth || 800);
    const h = fxCanvas.height = Math.max(200, shell.clientHeight || 400);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: w * (0.25 + Math.random() * 0.5),
        y: h * (0.28 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 9,
        vy: -5 - Math.random() * 7,
        g: 0.22 + Math.random() * 0.08,
        sz: 6 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        color: ["#fde047", "#22c55e", "#ef4444", "#38bdf8", "#e879f9"][i % 5],
        life: 1,
      });
    }
  }

  function drawParticles() {
    if (!particles.length) return;
    const ctx = fxCanvas.getContext?.("2d");
    if (!ctx) { particles.length = 0; return; }
    ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
      if (p.life <= 0 || p.y > fxCanvas.height + 24) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.sz, -p.sz * 0.45, p.sz * 2, p.sz * 0.9);
      ctx.restore();
    }
    if (!particles.length) ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  }

  function drawWheelCanvas() {
    const rect = wheelStage.getBoundingClientRect?.();
    const sz = Math.max(180, Math.round(Math.min(rect?.width || 280, rect?.height || 280)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (wheelCanvas.width !== Math.round(sz * dpr) || wheelCanvas.height !== Math.round(sz * dpr)) {
      wheelCanvas.width = Math.round(sz * dpr);
      wheelCanvas.height = Math.round(sz * dpr);
    }
    const ctx = wheelCanvas.getContext?.("2d");
    if (!ctx) return;

    const R = sz * 0.5;
    const cx = R;
    const cy = R * 0.968;
    const tiltY = 0.885;
    const step = (Math.PI * 2) / 37;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, sz, sz);

    // 1. Tilted 3D Mahogany Ball Track inside outer bowl
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, tiltY);

    ctx.beginPath();
    ctx.arc(0, 0, R * 0.865, 0, Math.PI * 2);
    const trackGrad = ctx.createRadialGradient(0, 0, R * 0.71, 0, 0, R * 0.865);
    trackGrad.addColorStop(0, "#3b1307");
    trackGrad.addColorStop(0.45, "#6e2711");
    trackGrad.addColorStop(0.82, "#4a1909");
    trackGrad.addColorStop(1, "#220a03");
    ctx.fillStyle = trackGrad;
    ctx.fill();

    // Inner track lip shadow & gold rim
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.752, 0, Math.PI * 2);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 8 Brass Diamond Ball Deflectors along the tilted track
    for (let d = 0; d < 8; d++) {
      const a = d * (Math.PI / 4);
      const dx = Math.cos(a) * R * 0.802;
      const dy = Math.sin(a) * R * 0.802;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(R * 0.030, 0);
      ctx.lineTo(0, R * 0.016);
      ctx.lineTo(-R * 0.030, 0);
      ctx.lineTo(0, -R * 0.016);
      ctx.closePath();
      const dGrad = ctx.createLinearGradient(-R * 0.02, -R * 0.015, R * 0.02, R * 0.015);
      dGrad.addColorStop(0, "#fef9c3");
      dGrad.addColorStop(0.5, "#facc15");
      dGrad.addColorStop(1, "#b45309");
      ctx.fillStyle = dGrad;
      ctx.fill();
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    }

    // 2. Spinning 37-Pocket European Roulette Rotor
    ctx.save();
    ctx.rotate(rotorAngle);

    // Outer metallic gold rotor ring
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.744, 0, Math.PI * 2);
    ctx.fillStyle = "#b45309";
    ctx.fill();

    const rNumOut = R * 0.730;
    const rNumIn = R * 0.576;
    const rCupIn = R * 0.436;
    const fontSize = Math.max(8, Math.round(R * 0.073));
    ctx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < 37; i++) {
      const num = RR_WHEEL_SEQ[i];
      const aMid = i * step - Math.PI / 2;
      const a0 = aMid - step / 2;
      const a1 = aMid + step / 2;
      const col = rrNumColor(num);

      // Number ring sector with rich shading
      ctx.beginPath();
      ctx.arc(0, 0, rNumOut, a0, a1);
      ctx.arc(0, 0, rNumIn, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = col === "grn" ? "#16a34a" : (col === "red" ? "#dc2626" : "#111622");
      ctx.fill();

      // Recessed pocket cup sector (with inner depth)
      ctx.beginPath();
      ctx.arc(0, 0, rNumIn, a0, a1);
      ctx.arc(0, 0, rCupIn, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = col === "grn" ? "#14532d" : (col === "red" ? "#7f1d1d" : "#070a12");
      ctx.fill();

      // 3D Gold Pocket Divider Fret (raised metallic bar between pockets)
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * rCupIn, Math.sin(a0) * rCupIn);
      ctx.lineTo(Math.cos(a0) * rNumOut, Math.sin(a0) * rNumOut);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.35;
      ctx.stroke();

      // Crisp radial pocket number
      ctx.save();
      const rTxt = (rNumOut + rNumIn) * 0.5;
      ctx.translate(Math.cos(aMid) * rTxt, Math.sin(aMid) * rTxt);
      ctx.rotate(aMid + Math.PI / 2);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(String(num), 0, 0);
      ctx.restore();
    }

    // Concentric 3D gold rings separating number track, pocket cups & cone
    [rNumOut, rNumIn, rCupIn].forEach((rad, idx) => {
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 1 ? "#fef08a" : "#eab308";
      ctx.lineWidth = idx === 2 ? 2.2 : 1.3;
      ctx.stroke();
    });

    // Polished Mahogany Center Cone with rotating wood-grain sheen
    ctx.beginPath();
    ctx.arc(0, 0, rCupIn - 1, 0, Math.PI * 2);
    const coneGrad = ctx.createRadialGradient(0, 0, R * 0.04, 0, 0, rCupIn);
    coneGrad.addColorStop(0, "#7c2d12");
    coneGrad.addColorStop(0.5, "#541d0b");
    coneGrad.addColorStop(1, "#260b03");
    ctx.fillStyle = coneGrad;
    ctx.fill();

    // Subtle rotating wood grain reflection streaks so cone rotation is visibly realistic
    for (let s = 0; s < 4; s++) {
      const sa = s * (Math.PI / 2) + 0.35;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rCupIn - 1.5, sa, sa + 0.28);
      ctx.closePath();
      ctx.fillStyle = s % 2 === 0 ? "rgba(253, 224, 71, 0.08)" : "rgba(0, 0, 0, 0.14)";
      ctx.fill();
    }

    ctx.restore(); // end rotor rotation

    // 3. Stationary studio light reflection & bowl shadow (stays fixed in 3D space)
    const sheen = ctx.createRadialGradient(-R * 0.24, -R * 0.26, R * 0.04, 0, 0, R * 0.85);
    sheen.addColorStop(0, "rgba(255, 252, 235, 0.24)");
    sheen.addColorStop(0.42, "rgba(255, 255, 255, 0.02)");
    sheen.addColorStop(0.84, "rgba(0, 0, 0, 0.14)");
    sheen.addColorStop(1, "rgba(0, 0, 0, 0.38)");
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.85, 0, Math.PI * 2);
    ctx.fillStyle = sheen;
    ctx.fill();

    ctx.restore(); // end 3D perspective tilt

    // 4. Helper functions for Ball & Sleek Compact 3D Brass Turret Finial
    const drawBall = () => {
      const bx = cx + Math.cos(ballAngle) * (R * ballRadiusFrac);
      const by = cy + Math.sin(ballAngle) * (R * ballRadiusFrac * tiltY);
      const br = Math.max(3.8, R * 0.032);
      ctx.beginPath();
      ctx.arc(bx + 1.4, by + 2.0, br, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.56)";
      ctx.fill();
      const ballGrad = ctx.createRadialGradient(bx - br * 0.36, by - br * 0.36, br * 0.08, bx, by, br);
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.65, "#f1f5f9");
      ballGrad.addColorStop(1, "#94a3b8");
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = ballGrad;
      ctx.fill();
    };

    const drawSleekTurret = () => {
      const u = R * 0.145;
      ctx.save();
      ctx.translate(cx, cy);

      // Soft cast shadow on mahogany cone
      ctx.beginPath();
      ctx.ellipse(2, u * 0.38, u * 1.18, u * 0.72, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
      ctx.fill();

      // Base brass collar
      const gBase = ctx.createLinearGradient(-u, 0, u, 0);
      gBase.addColorStop(0, "#78350f");
      gBase.addColorStop(0.32, "#fde047");
      gBase.addColorStop(0.55, "#fffbeb");
      gBase.addColorStop(0.8, "#d97706");
      gBase.addColorStop(1, "#451a03");

      ctx.beginPath();
      ctx.ellipse(0, u * 0.22, u * 1.02, u * 0.62, 0, 0, Math.PI * 2);
      ctx.fillStyle = gBase;
      ctx.fill();
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Mid tiered brass ring
      ctx.beginPath();
      ctx.ellipse(0, -u * 0.04, u * 0.72, u * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = gBase;
      ctx.fill();
      ctx.stroke();

      // Sleek vertical spindle shaft
      ctx.beginPath();
      ctx.roundRect(-u * 0.30, -u * 1.05, u * 0.60, u * 0.96, u * 0.14);
      ctx.fillStyle = gBase;
      ctx.fill();
      ctx.stroke();

      // 4 mini decorative horizontal cross-knobs (subtle rotating accent)
      for (let k = 0; k < 4; k++) {
        const ka = rotorAngle * 0.8 + k * (Math.PI / 2);
        const kx = Math.cos(ka) * u * 0.48;
        const ky = -u * 0.68 + Math.sin(ka) * u * 0.18;
        ctx.beginPath();
        ctx.arc(kx, ky, u * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = Math.sin(ka) > 0 ? "#fef08a" : "#b45309";
        ctx.fill();
      }

      // Top finial cap
      ctx.beginPath();
      ctx.ellipse(0, -u * 1.12, u * 0.48, u * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = gBase;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(-u * 0.08, -u * 1.16, u * 0.24, u * 0.12, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.fill();

      ctx.restore();
    };

    // Depth sort: if ball is behind the upper turret, draw ball first
    if (Math.sin(ballAngle) < -0.15 && ballRadiusFrac < 0.62) {
      drawBall();
      drawSleekTurret();
    } else {
      drawSleekTurret();
      drawBall();
    }

    ctx.restore();
  }

  function launchWheelSpin() {
    if (phase !== "betting") return;
    phase = "spinning";
    winHighlightNum = -1;
    phaseLblEl.textContent = tr("NO MORE BETS");
    clockNumEl.textContent = "0";
    ringFg.setAttribute("stroke-dashoffset", "94.25");
    progFill.style.width = "0%";
    lastRoundBets = { ...myBets };
    syncUi();

    const winNum = Math.floor(Math.random() * 37);
    const winIdx = RR_WHEEL_SEQ.indexOf(winNum);
    const step = (Math.PI * 2) / 37;
    const twoPi = Math.PI * 2;
    const rotor0 = rotorAngle;
    const rotorEnd = rotor0 + twoPi * (4.2 + Math.random() * 0.6);
    const ball0 = ballAngle;
    const pocket0 = rotor0 + winIdx * step - Math.PI / 2;
    let startOffset = ((ball0 - pocket0) % twoPi + twoPi) % twoPi;
    if (startOffset < 0.35) startOffset += twoPi;
    const totalRelDelta = startOffset + twoPi * 5;

    spinPlan = {
      winNum,
      winIdx,
      startPerf: performance.now(),
      durMs: 5400,
      rotor0,
      rotorEnd,
      totalRelDelta,
      droppedSfx: false,
    };
    startLoopSfx("rr_sfx_wheel_spin", 0.72);
    startLoopSfx("rr_sfx_ball_rattle", 0.68);
  }

  function showResultAndPayout(winNum) {
    if (phase === "payout") return;
    phase = "payout";
    stopSpinLoops();
    playCsSfx("rr_sfx_wheel_stop", 0.95, 50);
    winHighlightNum = winNum;

    history.unshift(winNum);
    if (history.length > 24) history = history.slice(0, 24);
    renderResultsBar();

    const col = rrNumColor(winNum);
    const colLabel = col === "grn" ? "ZERO" : (col === "red" ? tr("RED") : tr("BLACK"));
    phaseLblEl.textContent = `${winNum} ${colLabel}`;

    const winCellEls = [];
    for (const [key, list] of slotMap.entries()) {
      if (rrWinReturnMult(key, winNum) > 0) {
        list.forEach(({ btn }) => {
          btn.classList.add("is-win");
          winCellEls.push(btn);
        });
      }
    }
    const primaryWinEl = slotMap.get(`n${winNum}`)?.[0]?.btn || winCellEls[0] || boardPanel;

    let myWin = 0;
    for (const [key, amt] of Object.entries(myBets)) {
      myWin += amt * rrWinReturnMult(key, winNum);
    }
    myWin = Math.round(myWin * 100) / 100;
    const myStake = sumBets(myBets);

    if (myWin > 0) {
      wallet.cash = Math.round((wallet.cash + myWin) * 100) / 100;
      saveWallet();
      profPill.classList.add("is-win");
      for (let k = 0; k < 4; k++) {
        after(() => flyChip(primaryWinEl, balPill, "rr_assets/rr_chip_10k.png"), k * 90);
      }
      floatGain(profPill, myWin);
      spawnConfetti(myWin >= myStake * 5 ? 64 : 28);
      playCsSfx(myWin >= myStake * 5 ? "rr_sfx_big_win" : "rr_sfx_win", 1.0, 80);
    } else if (myStake > 0) {
      playCsSfx("rr_sfx_no_win", 0.85, 80);
    } else {
      playCsSfx("rr_sfx_win", 0.65, 80);
    }

    // Bots collect their winning chips smoothly!
    bots.forEach((bot, idx) => {
      let bWin = 0;
      for (const [k, amt] of Object.entries(bot.bets)) {
        bWin += amt * rrWinReturnMult(k, winNum);
      }
      if (bWin > 0) {
        bot.bal += Math.round(bWin);
        botDom[idx].card.classList.add("is-win");
        for (let c = 0; c < 2; c++) {
          after(() => flyChip(primaryWinEl, botDom[idx].avWrap, chipImgFor(bWin / 2)), 140 + c * 110);
        }
        floatGain(botDom[idx].card, bWin);
      }
    });

    resBanner.replaceChildren(
      el("div", `rr-res-num-badge c-${col}`, String(winNum)),
      el("div", "rr-res-win-txt", myWin > 0 ? `${tr("YOU WIN")} ₹${fmtMoney(myWin)}` : `${winNum} ${colLabel}`)
    );
    resBanner.hidden = false;
    syncUi();

    after(() => {
      resBanner.hidden = true;
      startRound();
    }, 3600);
  }

  function startRound() {
    phase = "betting";
    countdown = 15;
    winHighlightNum = -1;
    myBets = {};
    botBets = {};
    betUndoStack = [];
    profPill.classList.remove("is-win");
    bots.forEach((b, i) => {
      b.bets = {};
      botDom[i].card.classList.remove("is-win");
    });
    for (const list of slotMap.values()) {
      list.forEach(({ btn }) => btn.classList.remove("is-win", "is-my"));
    }
    clockNumEl.textContent = "15";
    ringFg.setAttribute("stroke", "#22c55e");
    ringFg.setAttribute("stroke-dashoffset", "0");
    progFill.style.width = "100%";
    progFill.classList.remove("is-urg");
    phaseLblEl.textContent = tr("PLACE YOUR BETS");
    renderSlotChips();
    syncUi();
    playCsSfx("rr_sfx_round_start", 0.85, 80);

    if (autoSpin && sumBets(lastRoundBets) > 0 && totalRs() >= sumBets(lastRoundBets)) {
      after(() => {
        if (phase === "betting") undoOrRebet();
      }, 450);
    }
  }

  function frameLoop(nowPerf) {
    if (!alive) return;
    if (phase === "spinning" && spinPlan) {
      const t = Math.min(1, (nowPerf - spinPlan.startPerf) / spinPlan.durMs);
      const easeR = 1 - Math.pow(1 - t, 3.6);
      rotorAngle = spinPlan.rotor0 + (spinPlan.rotorEnd - spinPlan.rotor0) * easeR;

      const step = (Math.PI * 2) / 37;
      const livePocketAng = rotorAngle + spinPlan.winIdx * step - Math.PI / 2;
      const settleT = 0.84;

      if (t < settleT) {
        const u = t / settleT;
        const ballProg = 1 - Math.pow(1 - u, 2.55);
        ballAngle = livePocketAng + spinPlan.totalRelDelta * (1 - ballProg);
        if (u < 0.72) {
          ballRadiusFrac = 0.785 - 0.025 * (u / 0.72);
        } else {
          if (!spinPlan.droppedSfx) {
            spinPlan.droppedSfx = true;
            stopSpinLoops();
            playCsSfx("rr_sfx_ball_drop", 0.95, 50);
          }
          const dt = (u - 0.72) / 0.28;
          const bounce = Math.abs(Math.sin(dt * Math.PI * 3)) * Math.pow(1 - dt, 1.5) * 0.055;
          ballRadiusFrac = 0.76 - 0.26 * dt + bounce;
        }
      } else {
        ballRadiusFrac = 0.505;
        ballAngle = livePocketAng;
      }

      if (t >= 1) {
        const wNum = spinPlan.winNum;
        spinPlan = null;
        showResultAndPayout(wNum);
      }
    }
    drawWheelCanvas();
    drawParticles();
    rafId = requestAnimationFrame(frameLoop);
  }
  if (typeof requestAnimationFrame === "function") {
    rafId = requestAnimationFrame(frameLoop);
  }

  // Bot & Crowd Betting Simulation
  const BOT_KEYS = ["red", "black", "even", "odd", "high", "low", "d1", "d2", "d3", "n0", "n7", "n17", "n23", "n32"];
  const BOT_CHIPS = [100, 100, 500, 500, 1000];
  every(() => {
    if (phase !== "betting") return;
    const drops = 2 + Math.floor(Math.random() * 3);
    for (let d = 0; d < drops; d++) {
      const bIdx = Math.floor(Math.random() * bots.length);
      const bot = bots[bIdx];
      const val = BOT_CHIPS[Math.floor(Math.random() * BOT_CHIPS.length)];
      if (bot.bal < val) continue;
      const key = BOT_KEYS[Math.floor(Math.random() * BOT_KEYS.length)];
      bot.bal -= val;
      bot.bets[key] = (bot.bets[key] || 0) + val;
      botBets[key] = (botBets[key] || 0) + val;
      const origin = d === 0 ? onlineBtn : botDom[bIdx].avWrap;
      const target = slotMap.get(key)?.[0]?.btn;
      if (flyLayer.children.length < 22) flyChip(origin, target, chipImgFor(val));
    }
    playCsSfx("rr_sfx_chip_place", 0.35, 280);
    renderSlotChips();
    syncUi();
  }, 540);

  // 15s Betting Countdown Timer
  every(() => {
    if (phase !== "betting") return;
    countdown -= 1;
    if (countdown <= 0) {
      launchWheelSpin();
      return;
    }
    clockNumEl.textContent = String(countdown);
    const frac = countdown / 15;
    ringFg.setAttribute("stroke-dashoffset", String((94.25 * (1 - frac)).toFixed(2)));
    progFill.style.width = `${Math.round(frac * 100)}%`;
    const isUrg = countdown <= 4;
    ringFg.setAttribute("stroke", isUrg ? "#ef4444" : "#22c55e");
    progFill.classList.toggle("is-urg", isUrg);
    playCsSfx(isUrg ? "rr_sfx_warn" : "rr_sfx_tick", 0.65, 200);
  }, 1000);

  // Spin Button Hold-for-Auto + Instant Spin
  let holdTimer = 0;
  let heldAuto = false;
  spinBtn.onpointerdown = () => {
    heldAuto = false;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      heldAuto = true;
      autoSpin = !autoSpin;
      syncUi();
      showToast(autoSpin ? "AUTO SPIN ON" : "AUTO SPIN OFF");
      if (autoSpin && phase === "betting") launchWheelSpin();
    }, 520);
  };
  spinBtn.onpointerup = spinBtn.onpointercancel = spinBtn.onpointerleave = () => clearTimeout(holdTimer);
  spinBtn.onclick = () => {
    clearTimeout(holdTimer);
    if (heldAuto) { heldAuto = false; return; }
    if (phase === "betting") launchWheelSpin();
  };

  // Modals
  function openRrModal(titleTxt, buildFn) {
    playCsSfx("rr_sfx_popup_open", 0.85, 50);
    modalBox.replaceChildren();
    const head = el("div", "rr-modal-head");
    const xBtn = button("✕", () => {
      overlay.hidden = true;
      playCsSfx("rr_sfx_popup_close", 0.85, 50);
    });
    xBtn.className = "rr-modal-close";
    xBtn.setAttribute("aria-label", tr("Close"));
    head.append(el("h3", "", titleTxt), xBtn);
    const body = el("div", "");
    buildFn(body);
    modalBox.append(head, body);
    overlay.hidden = false;
  }

  function openBonusModal() {
    openRrModal(tr("Bonus"), body => {
      const r = el("div", "rr-list-row");
      r.append(el("span", "", "VIP Cashback Bonus"), el("strong", "", "₹ 50 Available"));
      body.append(r);
    });
  }

  function openLeaderboardModal() {
    openRrModal(tr("Leaderboard"), body => {
      const list = [...bots.map(b => ({ name: b.name, bal: b.bal })), { name: profile?.name || "You", bal: totalRs() }]
        .sort((a, b) => b.bal - a.bal);
      list.forEach((p, idx) => {
        const r = el("div", "rr-list-row");
        r.append(el("span", "", `#${idx + 1} ${p.name}`), el("strong", "", `₹ ${Math.round(p.bal).toLocaleString("en-IN")}`));
        body.append(r);
      });
    });
  }

  function openHistoryModal() {
    openRrModal(tr("History"), body => {
      const row = el("div", "rr-res-balls");
      row.style.flexWrap = "wrap";
      row.append(...history.map(n => el("span", `rr-res-ball c-${rrNumColor(n)}`, String(n))));
      body.append(row);
    });
  }

  function openOnlineModal() {
    openRrModal(`${tr("Online")} (1,284)`, body => {
      bots.forEach(b => {
        const r = el("div", "rr-list-row");
        r.append(el("span", "", b.name), el("strong", "", `₹ ${Math.round(b.bal).toLocaleString("en-IN")}`));
        body.append(r);
      });
    });
  }

  function openRulesModal() {
    openRrModal(tr("Rules"), body => {
      [
        ["Straight (0..36)", "35 : 1 (36x)"],
        ["Dozen / Column (2 to 1)", "2 : 1 (3x)"],
        ["Red / Black / Even / Odd / 1-18 / 19-36", "1 : 1 (2x)"],
      ].forEach(([k, v]) => {
        const r = el("div", "rr-list-row");
        r.append(el("span", "", k), el("strong", "", v));
        body.append(r);
      });
    });
  }

  hubCleanup = () => {
    alive = false;
    if (rafId && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
    while (timers.length) clearTimeout(timers.pop());
    while (intervals.length) clearInterval(intervals.pop());
    clearTimeout(holdTimer);
    stopSpinLoops();
    flyLayer.replaceChildren();
    setHrBgm("");
  };

  renderResultsBar();
  startRound();
  setHrBgm("rr_bgm_lounge", true);
}

function rlRowWin(rowNum, winNum) {
  if (winNum === 0) return 0;
  if (rowNum === 1) return winNum % 3 === 0 ? 3 : 0;
  if (rowNum === 2) return winNum % 3 === 2 ? 3 : 0;
  if (rowNum === 3) return winNum % 3 === 1 ? 3 : 0;
  return 0;
}

function openClassicRouletteArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-classicroulette";
  inGameMusic = true;
  preloadRrAudio();

  const RL_CHIPS = [
    { val: 10, lbl: "10", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g10%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2314532d%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g10%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%2314532d%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E10%3C/text%3E%3C/svg%3E" },
    { val: 50, lbl: "50", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g50%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233b82f6%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231e3a8a%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g50%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%231e3a8a%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E50%3C/text%3E%3C/svg%3E" },
    { val: 100, lbl: "100", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g100%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%238b5cf6%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%234c1d95%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g100%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%234c1d95%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E100%3C/text%3E%3C/svg%3E" },
    { val: 500, lbl: "500", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g500%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f97316%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237c2d12%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g500%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%237c2d12%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E500%3C/text%3E%3C/svg%3E" },
    { val: 1000, lbl: "1000", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g1000%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g1000%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%237f1d1d%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E1K%3C/text%3E%3C/svg%3E" },
    { val: 5000, lbl: "5000", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g5000%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ec4899%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23831843%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g5000%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%23831843%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E5K%3C/text%3E%3C/svg%3E" },
    { val: 10000, lbl: "10000", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g10000%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f59e0b%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2378350f%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g10000%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%2378350f%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E10K%3C/text%3E%3C/svg%3E" },
  ];
  const chipSrcFor = amt => {
    for (let i = RL_CHIPS.length - 1; i >= 0; i--) {
      if (amt >= RL_CHIPS[i].val) return RL_CHIPS[i].img;
    }
    return RL_CHIPS[0].img;
  };
  const imgEl = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src; im.alt = alt; im.draggable = false;
    if (cls) im.className = cls;
    return im;
  };
  const fmtInt = n => Math.round(Number(n) || 0).toLocaleString("en-US");
  const fmtMoney = n => {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return v % 1 === 0 ? v.toLocaleString("en-US") : v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  let alive = true, rafId = 0;
  const timers = [], intervals = [];
  const after = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
  const every = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); intervals.push(id); return id; };

  const wheelCropImg = typeof Image === "function" ? new Image() : null;
  if (wheelCropImg) wheelCropImg.src = "rl_assets/images/wheel-reference-crop.png";

  const refAudio = typeof Audio === "function" ? new Audio("rl_assets/audio/reference-audio.m4a") : null;
  if (refAudio) {
    refAudio.loop = true;
    refAudio.volume = musicVolume ? Math.min(0.65, (musicVolume / 100) * 0.65) : 0;
    if (musicVolume > 0) refAudio.play().catch(() => {});
  }

  let history = [24, 14, 6, 10, 35, 20, 13, 4, 23, 12, 21, 25, 9];
  let selectedChip = 10, phase = "betting", countdown = 17, onlineCount = 351;
  let myBets = {}, crowdBets = {}, lastRoundBets = {}, cellChipStacks = {};
  let wheelAngle = 0, ballAngle = -Math.PI * 0.25, ballRadiusFrac = 0.78, spinPlan = null;

  const shell = el("section", "rl-shell");
  shell.setAttribute("aria-label", tr("Roulette"));

  const topBar = el("header", "rl-topbar");
  const topLeft = el("div", "rl-top-left");
  const backBtn = button("", closeHubScreen);
  backBtn.className = "rl-round-btn";
  backBtn.append(imgEl("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%2215%2018%209%2012%2015%206%22/%3E%3C/svg%3E", "<"));
  const infoBtn = button("i", openRulesModal);
  infoBtn.className = "rl-round-btn rl-info-btn";
  topLeft.append(backBtn, infoBtn);

  const histPill = el("div", "rl-hist-bar");
  const trendBtn = button("", openHistoryModal);
  trendBtn.className = "rl-trend-btn";
  trendBtn.append(imgEl("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%2222%207%2013.5%2015.5%208.5%2010.5%202%2017%22/%3E%3Cpolyline%20points%3D%2216%207%2022%207%2022%2013%22/%3E%3C/svg%3E", "Trend"));
  const histNumsEl = el("div", "rl-hist-nums");
  histPill.append(trendBtn, histNumsEl);

  const topRight = el("div", "rl-top-right");
  const addCashBtn = button("", () => {
    if (refAudio) refAudio.pause();
    openAddCashScreen(500, openClassicRouletteArena);
  });
  addCashBtn.className = "rl-add-pill";
  addCashBtn.innerHTML = `<span class="rl-add-coin">₹</span><span class="rl-add-txt"><strong>ADD</strong><small>teenpatti.com</small></span>`;
  const menuBtn = button("≡", () => {
    soundVolume = soundVolume ? 0 : 80;
    musicVolume = musicVolume ? 0 : 80;
    store("codexmaster-sound", soundVolume);
    store("codexmaster-music", musicVolume);
    if (refAudio) {
      refAudio.volume = musicVolume ? Math.min(0.65, (musicVolume / 100) * 0.65) : 0;
      if (musicVolume > 0) refAudio.play().catch(() => {});
      else refAudio.pause();
    }
    showToast(soundVolume ? "Sound & Music ON" : "Muted");
  });
  menuBtn.className = "rl-round-btn rl-menu-btn";
  topRight.append(addCashBtn, menuBtn);
  topBar.append(topLeft, histPill, topRight);

  const arena = el("div", "rl-arena");
  const wheelSide = el("div", "rl-wheel-side");
  const wheelCanvas = document.createElement("canvas");
  wheelCanvas.className = "rl-wheel-canvas";
  const winBoxPopup = el("div", "rl-wheel-winbox");
  winBoxPopup.hidden = true;
  wheelSide.append(wheelCanvas, winBoxPopup);

  const tableWrap = el("div", "rl-table-wrap");
  const tableHeader = el("div", "rl-table-header");
  const yourBetPill = el("div", "rl-stat-pill");
  const yourBetVal = el("strong", "", "0");
  yourBetPill.append(el("span", "", "Your bet"), yourBetVal);
  const timerCircle = el("div", "rl-timer-circle");
  const timerNumEl = el("strong", "", "17");
  timerCircle.append(timerNumEl);
  const totalBetPill = el("div", "rl-stat-pill");
  const totalBetVal = el("strong", "", "0");
  totalBetPill.append(el("span", "", "Total bet"), totalBetVal);
  tableHeader.append(yourBetPill, timerCircle, totalBetPill);

  const feltGrid = el("div", "rl-felt-grid");
  const cellMap = new Map();
  function makeCell(key, label, subLabel, cls, l, t, w, h) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `rl-cell ${cls}`;
    btn.style.left = l + "%"; btn.style.top = t + "%"; btn.style.width = w + "%"; btn.style.height = h + "%";
    const lblWrap = el("div", "rl-cell-lbl");
    if (label) lblWrap.append(el("strong", "", label));
    if (subLabel) lblWrap.append(el("small", "", subLabel));
    const chipsLayer = el("div", "rl-cell-chips");
    btn.append(lblWrap, chipsLayer);
    btn.addEventListener("click", () => placeUserBet(key, btn));
    feltGrid.append(btn);
    cellMap.set(key, { btn, chipsLayer });
    return btn;
  }

  makeCell("n0", "0", "36x", "c-grn is-zero", 0.6, 2.0, 7.6, 56.4);
  for (let r = 0; r < 3; r++) {
    const topPct = 2.0 + r * 18.8;
    for (let c = 0; c < 12; c++) {
      const n = c * 3 + (3 - r);
      makeCell(`n${n}`, String(n), "", `c-${rrNumColor(n)}`, 8.2 + c * 6.95, topPct, 6.95, 18.8);
    }
    const rNum = r + 1;
    makeCell(`row${rNum}`, rNum === 1 ? "1st row" : (rNum === 2 ? "2nd row" : "3rd row"), "3x", "c-felt is-row", 91.6, topPct, 7.8, 18.8);
  }
  [["d1", "1st 12 (3x)"], ["d2", "2nd 12 (3x)"], ["d3", "3rd 12 (3x)"]].forEach(([k, lbl], idx) => {
    makeCell(k, lbl, "", "c-felt is-doz", 8.2 + idx * 27.8, 58.4, 27.8, 19.2);
  });
  [["low", "1-18 (2x)", "c-felt"], ["even", "Even (2x)", "c-felt"], ["red", "2x", "c-red-solid"], ["black", "2x", "c-blk-solid"], ["odd", "Odd (2x)", "c-felt"], ["high", "19-36 (2x)", "c-felt"]].forEach(([k, lbl, cls], idx) => {
    makeCell(k, lbl, "", `${cls} is-out`, 8.2 + idx * 13.9, 77.6, 13.9, 20.4);
  });

  const phaseBanner = el("div", "rl-phase-banner");
  phaseBanner.hidden = true;
  const phaseBannerTxt = el("span", "", "Place Your Bet");
  phaseBanner.append(imgEl("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%2378350f%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%224%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2221%22%20fill%3D%22%23dc2626%22%20stroke%3D%22%23facc15%22%20stroke-width%3D%222.5%22%20stroke-dasharray%3D%225%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2213%22%20fill%3D%22%2315803d%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%225%22%20fill%3D%22%23fef08a%22/%3E%3C/svg%3E", "", "rl-banner-wheel"), phaseBannerTxt, imgEl("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%2378350f%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%224%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2221%22%20fill%3D%22%23dc2626%22%20stroke%3D%22%23facc15%22%20stroke-width%3D%222.5%22%20stroke-dasharray%3D%225%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2213%22%20fill%3D%22%2315803d%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%225%22%20fill%3D%22%23fef08a%22/%3E%3C/svg%3E", "", "rl-banner-wheel"));
  feltGrid.append(phaseBanner);

  tableWrap.append(tableHeader, feltGrid);
  arena.append(wheelSide, tableWrap);

  const footer = el("footer", "rl-footer");
  const footLeft = el("div", "rl-foot-left");
  const crowdBadge = button("", openHistoryModal);
  crowdBadge.className = "rl-crowd-badge";
  const crowdNumEl = el("span", "", String(onlineCount));
  crowdBadge.append(el("span", "rl-crowd-ico", "👥"), crowdNumEl);

  const playerBox = el("div", "rl-player-box");
  const playerAv = imgEl(profile?.photo || "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22av%22%20cx%3D%2240%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f59e0b%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2378350f%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2231%22%20fill%3D%22url%28%23av%29%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2211%22%20fill%3D%22%23fef3c7%22/%3E%3Cpath%20d%3D%22M14%2054c3-11%2012-16%2018-16s15%205%2018%2016%22%20fill%3D%22%23fef3c7%22/%3E%3C/svg%3E", "Player", "rl-player-av");
  const playerMeta = el("div", "rl-player-meta");
  const playerBalEl = el("span", "rl-player-bal", `₹ ${fmtMoney(totalRs())}`);
  playerBalEl.id = "rl-wallet-bal";
  playerMeta.append(el("strong", "", profile?.name || "player_Ep..."), playerBalEl);
  playerBox.append(playerAv, playerMeta);
  footLeft.append(crowdBadge, playerBox);

  const chipsDock = el("div", "rl-chips-dock");
  const chipBtns = RL_CHIPS.map(ch => {
    const b = button("", () => {
      selectedChip = ch.val;
      chipBtns.forEach(({ btn, val }) => btn.classList.toggle("is-selected", val === ch.val));
      playCsSfx("rr_sfx_chip_select", 0.9, 25);
    });
    b.className = "rl-chip-btn" + (ch.val === selectedChip ? " is-selected" : "");
    b.append(imgEl(ch.img, ch.lbl));
    chipsDock.append(b);
    return { btn: b, val: ch.val };
  });

  const repeatBtn = button("Repeat", repeatPreviousBets);
  repeatBtn.className = "rl-repeat-btn";
  footer.append(footLeft, chipsDock, repeatBtn);

  const flyLayer = el("div", "rl-fly-layer");
  const toastEl = el("div", "rl-toast", "");
  toastEl.hidden = true;
  shell.append(topBar, arena, footer, flyLayer, toastEl);
  hubScreen.replaceChildren(shell);
  hubScreen.hidden = false;

  function showToast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    after(() => { if (toastEl.textContent === msg) toastEl.hidden = true; }, 1800);
  }
  let bannerHideId = 0;
  function showPhaseBanner(text, ms = 1400) {
    if (bannerHideId) clearTimeout(bannerHideId);
    phaseBannerTxt.textContent = text;
    phaseBanner.hidden = false;
    phaseBanner.style.animation = "none";
    void phaseBanner.offsetWidth;
    phaseBanner.style.animation = "";
    bannerHideId = after(() => {
      phaseBanner.hidden = true;
      bannerHideId = 0;
    }, ms);
  }
  function sumMap(obj) {
    let s = 0; for (const v of Object.values(obj)) s += v;
    return Math.round(s * 100) / 100;
  }
  function evalWinMult(key, winNum) {
    return key.startsWith("row") ? rlRowWin(Number(key.slice(3)), winNum) : rrWinReturnMult(key, winNum);
  }
  function renderHistory() {
    histNumsEl.replaceChildren(...history.slice(-13).map((n, idx, arr) => el("span", `rl-h-pill c-${rrNumColor(n)}${idx === arr.length - 1 ? " is-latest" : ""}`, String(n))));
  }
  function syncCounters() {
    const myTot = sumMap(myBets);
    yourBetVal.textContent = fmtInt(myTot);
    totalBetVal.textContent = fmtInt(myTot + sumMap(crowdBets));
    playerBalEl.textContent = `₹ ${fmtMoney(totalRs())}`;
    repeatBtn.disabled = phase !== "betting" || sumMap(lastRoundBets) <= 0;
    renderPoints();
  }
  function pushChipVisual(key, amt) {
    const entry = cellMap.get(key);
    if (!entry) return;
    const list = cellChipStacks[key] || (cellChipStacks[key] = []);
    if (list.length < 10) list.push(amt);
    else list[list.length - 1] += amt;
    entry.chipsLayer.replaceChildren();
    list.forEach((val, idx) => {
      const chip = imgEl(chipSrcFor(val), "", "rl-placed-chip");
      chip.style.transform = `translate(${((idx % 3) - 1) * 5}px, ${-Math.min(idx, 5) * 2.5}px)`;
      entry.chipsLayer.append(chip);
    });
  }
  function flyChip(fromEl, toEl, chipSrc, delayMs = 0) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fr = fromEl?.getBoundingClientRect?.(), trRect = toEl?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width * 0.5 - 11, sy = fr.top + fr.height * 0.5 - 11;
    const ex = trRect.left + trRect.width * (0.3 + Math.random() * 0.4) - 11, ey = trRect.top + trRect.height * (0.3 + Math.random() * 0.4) - 11;
    const tok = imgEl(chipSrc, "", "rl-fly-chip");
    flyLayer.append(tok);
    const anim = tok.animate?.([
      { transform: `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(.95)`, opacity: 0.96 },
      { transform: `translate3d(${((sx + ex) * 0.5).toFixed(1)}px,${(Math.min(sy, ey) - 22).toFixed(1)}px,0) scale(1.15)`, opacity: 1, offset: 0.5 },
      { transform: `translate3d(${ex.toFixed(1)}px,${ey.toFixed(1)}px,0) scale(.82)`, opacity: 0.25 },
    ], { duration: 360, delay: delayMs, easing: "cubic-bezier(.22,.8,.36,1)", fill: "forwards" });
    if (anim) anim.onfinish = () => tok.remove(); else tok.remove();
  }
  function spawnWinningChipShower(winCells, myWin) {
    const gridRect = feltGrid.getBoundingClientRect?.();
    if (gridRect?.width) {
      const pool = ["data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g10%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2314532d%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g10%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%2314532d%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E10%3C/text%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g50%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233b82f6%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231e3a8a%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g50%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%231e3a8a%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E50%3C/text%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g100%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%238b5cf6%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%234c1d95%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g100%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%234c1d95%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E100%3C/text%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g1000%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g1000%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%237f1d1d%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E1K%3C/text%3E%3C/svg%3E"];
      for (let i = 0; i < 40; i++) {
        const tok = imgEl(pool[i % pool.length], "", "rl-shower-chip");
        const rx = gridRect.left + gridRect.width * (0.12 + Math.random() * 0.76);
        const ry = gridRect.top + gridRect.height * (0.12 + Math.random() * 0.68);
        tok.style.left = rx.toFixed(1) + "px"; tok.style.top = ry.toFixed(1) + "px";
        flyLayer.append(tok);
        const tRect = ((myWin > 0 && i % 4 === 0) ? playerAv : crowdBadge).getBoundingClientRect?.();
        const tx = tRect ? (tRect.left + tRect.width * 0.5 - rx) : -120;
        const ty = tRect ? (tRect.top + tRect.height * 0.5 - ry) : 120;
        const anim = tok.animate?.([
          { transform: "scale(0.4) translateY(-16px)", opacity: 0 },
          { transform: "scale(1.05) translateY(0px)", opacity: 1, offset: 0.22 },
          { transform: "scale(1.0) translateY(0px)", opacity: 1, offset: 0.55 },
          { transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(0.55)`, opacity: 0 },
        ], { duration: 1350, delay: i * 16, easing: "cubic-bezier(.25,.8,.3,1)", fill: "forwards" });
        if (anim) anim.onfinish = () => tok.remove(); else tok.remove();
      }
    }
    if (myWin > 0 && winCells.length) {
      for (let k = 0; k < 5; k++) flyChip(winCells[0], playerAv, "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g1000%22%20cx%3D%2235%25%22%20cy%3D%2230%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url%28%23g1000%29%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223.5%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2217.5%22%20fill%3D%22%237f1d1d%22%20stroke%3D%22%23fef08a%22%20stroke-width%3D%221.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2237%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E1K%3C/text%3E%3C/svg%3E", k * 80);
    }
  }
  function placeUserBet(key, targetBtn) {
    if (phase !== "betting") { showToast(tr("No more bets")); return; }
    if (totalRs() < selectedChip) { showToast(tr("Insufficient cash!")); return; }
    wallet.cash = Math.round((wallet.cash - selectedChip) * 100) / 100;
    myBets[key] = (myBets[key] || 0) + selectedChip;
    saveWallet();
    flyChip(chipBtns.find(c => c.val === selectedChip)?.btn || playerBox, targetBtn, chipSrcFor(selectedChip));
    pushChipVisual(key, selectedChip);
    playCsSfx("rr_sfx_chip_place", 0.9, 25);
    syncCounters();
  }
  function repeatPreviousBets() {
    if (phase !== "betting") return;
    const prevTot = sumMap(lastRoundBets);
    if (prevTot <= 0) return;
    if (totalRs() < prevTot) { showToast(tr("Insufficient cash!")); return; }
    wallet.cash = Math.round((wallet.cash - prevTot) * 100) / 100;
    saveWallet();
    for (const [k, amt] of Object.entries(lastRoundBets)) {
      myBets[k] = (myBets[k] || 0) + amt;
      pushChipVisual(k, amt);
      flyChip(repeatBtn, cellMap.get(k)?.btn, chipSrcFor(amt));
    }
    playCsSfx("rr_sfx_chip_place", 0.95, 30);
    syncCounters();
  }
  let ballTrail = [];
  function drawWheel() {
    const rect = wheelSide.getBoundingClientRect?.();
    const sz = Math.max(200, Math.round(Math.min(rect?.width || 310, rect?.height || 310)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (wheelCanvas.width !== Math.round(sz * dpr) || wheelCanvas.height !== Math.round(sz * dpr)) {
      wheelCanvas.width = Math.round(sz * dpr);
      wheelCanvas.height = Math.round(sz * dpr);
    }
    const ctx = wheelCanvas.getContext?.("2d");
    if (!ctx) return;

    const R = sz * 0.5;
    const cx = R;
    const cy = R * 1.02;
    const tiltY = 0.88;
    const step = (Math.PI * 2) / 37;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, sz, sz);

    // 1. 3D Tilted Outer Carved Mahogany & Brass Bowl
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, tiltY);

    // Deep ambient base shadow
    ctx.beginPath();
    ctx.arc(0, R * 0.045, R * 0.975, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fill();

    // Multi-bevel sculpted outer brass rim
    const outerBezel = ctx.createLinearGradient(-R, -R, R, R);
    outerBezel.addColorStop(0.0, "#fef9c3");
    outerBezel.addColorStop(0.16, "#b45309");
    outerBezel.addColorStop(0.34, "#fde047");
    outerBezel.addColorStop(0.55, "#451a03");
    outerBezel.addColorStop(0.78, "#f59e0b");
    outerBezel.addColorStop(1.0, "#78350f");
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.975, 0, Math.PI * 2);
    ctx.fillStyle = outerBezel;
    ctx.fill();

    // Outer mahogany wood molding with rich warm burl tone
    const woodOuter = ctx.createRadialGradient(-R * 0.28, -R * 0.28, R * 0.65, 0, 0, R * 0.948);
    woodOuter.addColorStop(0, "#9a3412");
    woodOuter.addColorStop(0.45, "#5c200b");
    woodOuter.addColorStop(0.84, "#290c04");
    woodOuter.addColorStop(1, "#120301");
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.948, 0, Math.PI * 2);
    ctx.fillStyle = woodOuter;
    ctx.fill();

    // Recessed gold inlay ring & overhanging lip shadow
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.876, 0, Math.PI * 2);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sloped Mahogany Ball Track
    const trackGrad = ctx.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.68, 0, 0, R * 0.872);
    trackGrad.addColorStop(0, "#7c2d12");
    trackGrad.addColorStop(0.52, "#4a1909");
    trackGrad.addColorStop(0.92, "#240a03");
    trackGrad.addColorStop(1, "#120401");
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.872, 0, Math.PI * 2);
    ctx.fillStyle = trackGrad;
    ctx.fill();

    // Subtle concentric lathe grooves on ball track
    [0.845, 0.815].forEach(rf => {
      ctx.beginPath();
      ctx.arc(0, 0, R * rf, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
      ctx.lineWidth = 0.9;
      ctx.stroke();
    });

    // 8 Faceted 3D Brass Diamond Deflectors
    for (let d = 0; d < 8; d++) {
      const da = d * (Math.PI / 4);
      const dx = Math.cos(da) * R * 0.806;
      const dy = Math.sin(da) * R * 0.806;
      const dw = R * 0.036;
      const dh = R * 0.021;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(da);

      // Cast shadow
      ctx.beginPath();
      ctx.moveTo(dw, 2.4);
      ctx.lineTo(0, dh + 2.4);
      ctx.lineTo(-dw, 2.4);
      ctx.lineTo(0, -dh + 2.4);
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
      ctx.fill();

      // 4-facet 3D diamond
      const facets = [
        [[0, 0], [-dw, 0], [0, -dh], "#fef9c3"],
        [[0, 0], [0, -dh], [dw, 0], "#facc15"],
        [[0, 0], [-dw, 0], [0, dh], "#d97706"],
        [[0, 0], [dw, 0], [0, dh], "#78350f"],
      ];
      for (const [p1, p2, p3, col] of facets) {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.lineTo(p3[0], p3[1]);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Spinning 37-Pocket European Rotor
    ctx.save();
    ctx.rotate(wheelAngle);

    const rNumOut = R * 0.735;
    const rNumIn = R * 0.585;
    const rCupIn = R * 0.448;

    // Outer metallic rotor ring
    ctx.beginPath();
    ctx.arc(0, 0, rNumOut + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "#b45309";
    ctx.fill();

    ctx.font = `900 ${Math.max(8, Math.round(R * 0.072))}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < 37; i++) {
      const num = RR_WHEEL_SEQ[i];
      const aMid = i * step - Math.PI / 2;
      const a0 = aMid - step / 2;
      const a1 = aMid + step / 2;
      const col = rrNumColor(num);

      // Curved Number Ring Sector
      const secGrad = ctx.createRadialGradient(0, 0, rNumIn, 0, 0, rNumOut);
      if (col === "grn") {
        secGrad.addColorStop(0, "#15803d");
        secGrad.addColorStop(1, "#22c55e");
      } else if (col === "red") {
        secGrad.addColorStop(0, "#b91c1c");
        secGrad.addColorStop(1, "#ef4444");
      } else {
        secGrad.addColorStop(0, "#0b0f19");
        secGrad.addColorStop(1, "#1e293b");
      }
      ctx.beginPath();
      ctx.arc(0, 0, rNumOut, a0, a1);
      ctx.arc(0, 0, rNumIn, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = secGrad;
      ctx.fill();

      // Deep 3D Recessed Pocket Cup
      const cupGrad = ctx.createRadialGradient(0, 0, rCupIn, 0, 0, rNumIn);
      if (col === "grn") {
        cupGrad.addColorStop(0, "#052e16");
        cupGrad.addColorStop(0.75, "#14532d");
        cupGrad.addColorStop(1, "#02180b");
      } else if (col === "red") {
        cupGrad.addColorStop(0, "#450a0a");
        cupGrad.addColorStop(0.75, "#7f1d1d");
        cupGrad.addColorStop(1, "#290404");
      } else {
        cupGrad.addColorStop(0, "#02040a");
        cupGrad.addColorStop(0.75, "#0f172a");
        cupGrad.addColorStop(1, "#010205");
      }
      ctx.beginPath();
      ctx.arc(0, 0, rNumIn, a0, a1);
      ctx.arc(0, 0, rCupIn, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = cupGrad;
      ctx.fill();

      // Dynamic Specular Light-Reactive Gold Fret (shimmers as wheel spins!)
      const worldA = a0 + wheelAngle;
      const glint = Math.pow(Math.max(0, Math.cos(worldA + Math.PI * 0.25)), 5);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0 + 0.007) * rCupIn, Math.sin(a0 + 0.007) * rCupIn);
      ctx.lineTo(Math.cos(a0 + 0.007) * rNumOut, Math.sin(a0 + 0.007) * rNumOut);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.62)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * rCupIn, Math.sin(a0) * rCupIn);
      ctx.lineTo(Math.cos(a0) * rNumOut, Math.sin(a0) * rNumOut);
      ctx.strokeStyle = glint > 0.35 ? "#fffbeb" : (glint > 0.12 ? "#fde047" : "#ca8a04");
      ctx.lineWidth = glint > 0.35 ? 1.8 : 1.25;
      ctx.stroke();

      // Crisp Embossed Pocket Number
      ctx.save();
      const rt = (rNumOut + rNumIn) * 0.5;
      ctx.translate(Math.cos(aMid) * rt, Math.sin(aMid) * rt);
      ctx.rotate(aMid + Math.PI / 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillText(String(num), 0, 1.1);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(String(num), 0, 0);
      ctx.restore();
    }

    // Concentric 3D Gold Separator Rings
    [rNumOut, rNumIn, rCupIn].forEach((rad, idx) => {
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 1 ? "#fef08a" : "#eab308";
      ctx.lineWidth = idx === 2 ? 2.4 : 1.5;
      ctx.stroke();
    });

    // Polished 8-Panel Inlaid Rosewood/Mahogany Center Cone
    ctx.beginPath();
    ctx.arc(0, 0, rCupIn - 1, 0, Math.PI * 2);
    const cg = ctx.createRadialGradient(0, 0, R * 0.03, 0, 0, rCupIn);
    cg.addColorStop(0, "#9a3412");
    cg.addColorStop(0.55, "#5c200b");
    cg.addColorStop(1, "#240902");
    ctx.fillStyle = cg;
    ctx.fill();

    for (let g = 0; g < 8; g++) {
      const ga0 = g * (Math.PI / 4);
      const ga1 = ga0 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rCupIn - 1.5, ga0, ga1);
      ctx.closePath();
      ctx.fillStyle = g % 2 === 0 ? "rgba(253, 224, 71, 0.06)" : "rgba(0, 0, 0, 0.14)";
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ga0) * (rCupIn - 1.5), Math.sin(ga0) * (rCupIn - 1.5));
      ctx.strokeStyle = "rgba(250, 204, 21, 0.25)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    ctx.restore(); // end rotor rotation

    // 3. Stationary Overhead Studio Light Sheen & Lip Depth Shadow
    const diagSheen = ctx.createLinearGradient(-R * 0.68, -R * 0.68, R * 0.68, R * 0.68);
    diagSheen.addColorStop(0.0, "rgba(255, 250, 220, 0.03)");
    diagSheen.addColorStop(0.40, "rgba(255, 248, 210, 0.22)");
    diagSheen.addColorStop(0.52, "rgba(255, 255, 255, 0.28)");
    diagSheen.addColorStop(0.66, "rgba(255, 248, 210, 0.04)");
    diagSheen.addColorStop(1.0, "rgba(0, 0, 0, 0.30)");
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.945, 0, Math.PI * 2);
    ctx.fillStyle = diagSheen;
    ctx.fill();

    ctx.restore(); // end 3D perspective tilt

    // 4. Helper: 3D Pearl Ball + Silky Motion Trail
    const drawBall = () => {
      const bx = cx + Math.cos(ballAngle) * (R * ballRadiusFrac);
      const by = cy + Math.sin(ballAngle) * (R * ballRadiusFrac * tiltY);
      const br = Math.max(4.0, R * 0.035);

      if (phase === "spinning") {
        ballTrail.push({ x: bx, y: by });
        if (ballTrail.length > 9) ballTrail.shift();
        for (let ti = 0; ti < ballTrail.length - 1; ti++) {
          const pt = ballTrail[ti];
          const frac = (ti + 1) / ballTrail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, br * (0.35 + 0.55 * frac), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(frac * 0.26).toFixed(2)})`;
          ctx.fill();
        }
      } else if (ballTrail.length) {
        ballTrail = [];
      }

      ctx.beginPath();
      ctx.arc(bx + 1.8, by + 2.4, br, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.62)";
      ctx.fill();

      const bg = ctx.createRadialGradient(bx - br * 0.36, by - br * 0.36, br * 0.08, bx, by, br);
      bg.addColorStop(0, "#ffffff");
      bg.addColorStop(0.55, "#f8fafc");
      bg.addColorStop(0.85, "#cbd5e1");
      bg.addColorStop(1, "#64748b");
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
    };

    // 5. Helper: Compact Sleek Lathe-Turned Brass Finial (No Cartoon Outlines)
    const drawSleekFinial = () => {
      const u = R * 0.125;
      ctx.save();
      ctx.translate(cx, cy);

      // Soft ambient shadow cast onto mahogany cone
      ctx.beginPath();
      ctx.ellipse(2.5, u * 0.36, u * 1.45, u * 0.82, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.56)";
      ctx.fill();

      const latheGrad = (halfW) => {
        const g = ctx.createLinearGradient(-halfW, 0, halfW, 0);
        g.addColorStop(0.0, "#3b1504");
        g.addColorStop(0.20, "#b45309");
        g.addColorStop(0.38, "#fef9c3");
        g.addColorStop(0.46, "#ffffff");
        g.addColorStop(0.66, "#eab308");
        g.addColorStop(0.88, "#78350f");
        g.addColorStop(1.0, "#d97706");
        return g;
      };

      // Flared brass base skirt
      ctx.beginPath();
      ctx.ellipse(0, u * 0.22, u * 1.28, u * 0.72, 0, 0, Math.PI * 2);
      ctx.fillStyle = latheGrad(u * 1.28);
      ctx.fill();

      // Subtle dark groove ring on base
      ctx.beginPath();
      ctx.ellipse(0, u * 0.14, u * 1.05, u * 0.58, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(41, 14, 2, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Stepped mid collar
      ctx.beginPath();
      ctx.ellipse(0, -u * 0.02, u * 0.88, u * 0.49, 0, 0, Math.PI * 2);
      ctx.fillStyle = latheGrad(u * 0.88);
      ctx.fill();

      // Slim tapered metal spindle neck
      ctx.beginPath();
      ctx.moveTo(-u * 0.42, -u * 0.06);
      ctx.lineTo(-u * 0.28, -u * 0.84);
      ctx.lineTo(u * 0.28, -u * 0.84);
      ctx.lineTo(u * 0.42, -u * 0.06);
      ctx.closePath();
      ctx.fillStyle = latheGrad(u * 0.42);
      ctx.fill();

      // Precision upper ring collar
      ctx.beginPath();
      ctx.ellipse(0, -u * 0.82, u * 0.48, u * 0.26, 0, 0, Math.PI * 2);
      ctx.fillStyle = latheGrad(u * 0.48);
      ctx.fill();

      // Smooth rounded top cap dome
      ctx.beginPath();
      ctx.ellipse(0, -u * 0.96, u * 0.36, u * 0.22, 0, 0, Math.PI * 2);
      ctx.fillStyle = latheGrad(u * 0.36);
      ctx.fill();

      // Pinpoint top light glint
      ctx.beginPath();
      ctx.ellipse(-u * 0.05, -u * 1.01, u * 0.18, u * 0.09, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      ctx.fill();

      ctx.restore();
    };

    // Depth sort: ball behind upper finial renders underneath naturally
    if (Math.sin(ballAngle) < -0.10 && ballRadiusFrac < 0.62) {
      drawBall();
      drawSleekFinial();
    } else {
      drawSleekFinial();
      drawBall();
    }

    ctx.restore();
  }
  function startWheelSpin() {
    if (phase !== "betting") return;
    phase = "spinning"; timerCircle.hidden = true; winBoxPopup.hidden = true;
    wheelSide.classList.add("is-expanded");
    showPhaseBanner(tr("No more bets"), 1500);
    lastRoundBets = { ...myBets }; syncCounters();
    const winNum = Math.floor(Math.random() * 37), winIdx = RR_WHEEL_SEQ.indexOf(winNum), step = (Math.PI * 2) / 37, twoPi = Math.PI * 2;
    const rotor0 = wheelAngle, rotorEnd = rotor0 - twoPi * (5.6 + Math.random() * 0.6);
    const pocket0 = rotor0 + winIdx * step - Math.PI / 2;
    let startOffset = ((ballAngle - pocket0) % twoPi + twoPi) % twoPi;
    if (startOffset < 0.4) startOffset += twoPi;
    spinPlan = { winNum, winIdx, startPerf: performance.now(), durMs: 7200, rotor0, rotorEnd, totalRelDelta: startOffset + twoPi * 7, droppedSfx: false };
    playCsSfx("rr_sfx_wheel_spin", 0.9, 50);
  }
  function finishSpinAndPayout(winNum) {
    if (phase === "payout") return;
    phase = "payout"; wheelSide.classList.remove("is-expanded");
    playCsSfx("rr_sfx_wheel_stop", 0.95, 50);
    history.push(winNum); if (history.length > 24) history = history.slice(-24);
    renderHistory();
    const col = rrNumColor(winNum);
    winBoxPopup.className = `rl-wheel-winbox c-${col}`; winBoxPopup.textContent = String(winNum); winBoxPopup.hidden = false;
    const winCellEls = [];
    for (const [key, entry] of cellMap.entries()) {
      if (evalWinMult(key, winNum) > 0) { entry.btn.classList.add("is-win"); winCellEls.push(entry.btn); }
    }
    let myWin = 0;
    for (const [key, amt] of Object.entries(myBets)) myWin += amt * evalWinMult(key, winNum);
    myWin = Math.round(myWin * 100) / 100;
    if (myWin > 0) {
      wallet.cash = Math.round((wallet.cash + myWin) * 100) / 100; saveWallet();
      playCsSfx("rr_sfx_big_win", 1.0, 80); showToast(`${tr("YOU WIN")} ₹${fmtMoney(myWin)}!`);
    } else playCsSfx("rr_sfx_win", 0.75, 80);
    after(() => spawnWinningChipShower(winCellEls, myWin), 450);
    syncCounters();
    after(() => { winBoxPopup.hidden = true; beginBettingRound(); }, 5200);
  }
  function beginBettingRound() {
    phase = "betting"; countdown = 17; myBets = {}; crowdBets = {}; cellChipStacks = {};
    for (const entry of cellMap.values()) { entry.btn.classList.remove("is-win"); entry.chipsLayer.replaceChildren(); }
    timerCircle.hidden = false; timerNumEl.textContent = "17";
    onlineCount = 348 + Math.floor(Math.random() * 8); crowdNumEl.textContent = String(onlineCount);
    syncCounters(); playCsSfx("rr_sfx_round_start", 0.85, 80); showPhaseBanner(tr("Place Your Bet"), 1600);
  }
  function frameLoop(nowPerf) {
    if (!alive) return;
    const step = (Math.PI * 2) / 37;
    if (phase === "spinning" && spinPlan) {
      const t = Math.min(1, (nowPerf - spinPlan.startPerf) / spinPlan.durMs);
      // Smooth launch ramp (0..0.10) + long silky deceleration (0.10..1.0)
      const easeRotor = t < 0.10
        ? 0.18 * (t / 0.10) * (t / 0.10)
        : 0.18 + 0.82 * (1 - Math.pow(1 - (t - 0.10) / 0.90, 3.2));
      wheelAngle = spinPlan.rotor0 + (spinPlan.rotorEnd - spinPlan.rotor0) * easeRotor;

      const livePocketAng = wheelAngle + spinPlan.winIdx * step - Math.PI / 2;
      const settleT = 0.88;
      if (t < settleT) {
        const u = t / settleT;
        const ballProg = u < 0.10
          ? 0.16 * (u / 0.10) * (u / 0.10)
          : 0.16 + 0.84 * (1 - Math.pow(1 - (u - 0.10) / 0.90, 2.65));
        // Subtle fret rattle in final approach
        const fretJitter = u > 0.72 ? Math.sin((1 - u) * 55) * (1 - u) * 0.08 : 0;
        ballAngle = livePocketAng + spinPlan.totalRelDelta * (1 - ballProg) + fretJitter;

        if (u < 0.68) {
          ballRadiusFrac = 0.828 - 0.028 * (u / 0.68);
        } else {
          if (!spinPlan.droppedSfx) {
            spinPlan.droppedSfx = true;
            playCsSfx("rr_sfx_ball_drop", 0.95, 50);
          }
          const dt = (u - 0.68) / 0.32;
          const dampedBounce = Math.abs(Math.sin(dt * Math.PI * 3.0)) * Math.pow(1 - dt, 1.65) * 0.062;
          ballRadiusFrac = 0.80 - 0.285 * dt + dampedBounce;
        }
      } else {
        ballRadiusFrac = 0.515;
        ballAngle = livePocketAng;
      }
      if (t >= 1) {
        const wNum = spinPlan.winNum;
        spinPlan = null;
        finishSpinAndPayout(wNum);
      }
    } else {
      wheelAngle -= 0.0065;
      const idx = Math.max(0, RR_WHEEL_SEQ.indexOf(history[history.length - 1] ?? 0));
      ballAngle = wheelAngle + idx * step - Math.PI / 2;
      ballRadiusFrac = 0.515;
    }
    drawWheel();
    rafId = requestAnimationFrame(frameLoop);
  }
  if (typeof requestAnimationFrame === "function") rafId = requestAnimationFrame(frameLoop);

  const CROWD_KEYS = ["red", "black", "even", "odd", "low", "high", "d1", "d2", "d3", "row1", "row2", "row3", "n0", "n7", "n9", "n14", "n17", "n23", "n25", "n32"];
  const CROWD_VALS = [10, 50, 100, 100, 500, 1000];
  every(() => {
    if (phase !== "betting") return;
    const count = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      const k = CROWD_KEYS[Math.floor(Math.random() * CROWD_KEYS.length)];
      const v = CROWD_VALS[Math.floor(Math.random() * CROWD_VALS.length)];
      crowdBets[k] = (crowdBets[k] || 0) + v;
      pushChipVisual(k, v);
      if (flyLayer.children.length < 24) flyChip(crowdBadge, cellMap.get(k)?.btn, chipSrcFor(v), i * 55);
    }
    playCsSfx("rr_sfx_chip_place", 0.32, 260);
    syncCounters();
  }, 520);

  every(() => {
    if (phase !== "betting") return;
    countdown -= 1;
    if (countdown <= 0) { startWheelSpin(); return; }
    timerNumEl.textContent = String(countdown);
    playCsSfx(countdown <= 4 ? "rr_sfx_warn" : "rr_sfx_tick", 0.6, 200);
  }, 1000);

  function openHistoryModal() {
    const dlg = el("dialog", "rr-modal"), hd = el("div", "rr-modal-head"), xBtn = button("✕", () => dlg.close());
    xBtn.className = "rr-modal-close"; hd.append(el("h3", "", tr("Last Results")), xBtn);
    const wrap = el("div", "rl-hist-nums"); wrap.style.flexWrap = "wrap";
    wrap.append(...history.slice().reverse().map(n => el("span", `rl-h-pill c-${rrNumColor(n)}`, String(n))));
    dlg.append(hd, wrap); shell.append(dlg); dlg.addEventListener("close", () => dlg.remove(), { once: true }); dlg.showModal();
  }
  function openRulesModal() {
    const dlg = el("dialog", "rr-modal"), hd = el("div", "rr-modal-head"), xBtn = button("✕", () => dlg.close());
    xBtn.className = "rr-modal-close"; hd.append(el("h3", "", tr("Roulette Rules")), xBtn);
    const body = el("div", "");
    [["Straight Number (0..36)", "36x"], ["Row (1st / 2nd / 3rd row)", "3x"], ["Dozen (1st / 2nd / 3rd 12)", "3x"], ["1-18 / 19-36 / Even / Odd / Red / Black", "2x"]].forEach(([k, v]) => {
      const r = el("div", "rr-list-row"); r.append(el("span", "", k), el("strong", "", v)); body.append(r);
    });
    dlg.append(hd, body); shell.append(dlg); dlg.addEventListener("close", () => dlg.remove(), { once: true }); dlg.showModal();
  }

  hubCleanup = () => {
    alive = false;
    if (rafId && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
    while (timers.length) clearTimeout(timers.pop());
    while (intervals.length) clearInterval(intervals.pop());
    if (refAudio) { try { refAudio.pause(); refAudio.src = ""; } catch {} }
    flyLayer.replaceChildren();
    setHrBgm("");
  };

  renderHistory();
  beginBettingRound();
}

function openJhandiMundaArena() {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-jhandimunda";
  inGameMusic = true;
  preloadRrAudio();

  const SYMBOL_DICE = [["die-01", "die-07", "die-13", "die-19", "die-25", "die-31"], ["die-02", "die-08", "die-14", "die-20", "die-26", "die-32"], ["die-03", "die-09", "die-15", "die-21", "die-27", "die-33"], ["die-04", "die-10", "die-16", "die-22", "die-28", "die-34"], ["die-05", "die-11", "die-17", "die-23", "die-29", "die-35"], ["die-06", "die-12", "die-18", "die-24", "die-30", "die-36"]];
  const FACE_FALLBACKS = ["data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-crown%22/%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-flower%22/%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-leaf%22/%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-spade%22/%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-fleur%22/%3E%3C/svg%3E", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22-65%20-65%20130%20130%22%3E%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%3Cuse%20href%3D%22%23sym-flag%22/%3E%3C/svg%3E"];
  const BOX_DIRS = ["up-left", "up", "up-right", "left", "down", "right"];
  const JM_BOXES = [
    { id: "crown",  name: "Crown",        hist: ["2","X","X","X","X","X","X","X","X","X"] },
    { id: "flower", name: "Flower",       hist: ["3","X","X","X","X","X","X","X","X","X"] },
    { id: "leaf",   name: "Leaf",         hist: ["X","2","2","2","X","X","2","4","X","X"] },
    { id: "spade",  name: "Spade",        hist: ["X","X","X","X","2","X","X","X","2","X"] },
    { id: "fleur",  name: "Fleur-de-lis", hist: ["X","2","X","X","2","2","2","2","X","X"] },
    { id: "flag",   name: "Flag",         hist: ["X","X","2","2","X","X","X","X","X","X"] },
  ];
  const JM_CHIPS = [
    { val: 10,    lbl: "10",    img: "jm_assets/chip-10.svg",    fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%2316a34a%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E10%3C/text%3E%3C/svg%3E" },
    { val: 50,    lbl: "50",    img: "jm_assets/chip-50.svg",    fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%230d9488%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E50%3C/text%3E%3C/svg%3E" },
    { val: 100,   lbl: "100",   img: "jm_assets/chip-100.svg",   fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%232563eb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2214%22%3E100%3C/text%3E%3C/svg%3E" },
    { val: 1000,  lbl: "1000",  img: "jm_assets/chip-1000.svg",  fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%23d97706%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2211%22%3E1000%3C/text%3E%3C/svg%3E" },
    { val: 5000,  lbl: "5000",  img: "jm_assets/chip-5000.svg",  fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%23ea580c%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2211%22%3E5000%3C/text%3E%3C/svg%3E" },
    { val: 10000, lbl: "10000", img: "jm_assets/chip-10000.svg", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22%23dc2626%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.5%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-dasharray%3D%226%205%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fffbeb%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.4%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2236.5%22%20text-anchor%3D%22middle%22%20fill%3D%22%23111827%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-weight%3D%22900%22%20font-size%3D%2211%22%3E10000%3C/text%3E%3C/svg%3E" },
  ];
  const SEAT_DATA = [
    { side: "left",  name: "Piyaar",       bal: 267462, badge: "WINNER", av: "jm_assets/avatars/player-01.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23dc2626%22/%3E%3Cpath%20d%3D%22M18%2026%20C18%2014%2046%2014%2046%2026%20C46%2020%2038%2017%2032%2017%20C26%2017%2018%2020%2018%2026%20Z%22%20fill%3D%22%2318181b%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23eab68d%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
    { side: "left",  name: "player_H1X4L", bal: 33648,  badge: "",       av: "jm_assets/avatars/player-02.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23db2777%22/%3E%3Cpath%20d%3D%22M14%2048%20C12%2022%2020%2010%2032%2010%20C44%2010%2052%2022%2050%2048%20L45%2048%20L45%2028%20C40%2022%2024%2022%2019%2028%20L19%2048%20Z%22%20fill%3D%22%231c1917%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23f5c29b%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
    { side: "left",  name: "player_sZo7S", bal: 41664,  badge: "",       av: "jm_assets/avatars/player-03.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%237c3aed%22/%3E%3Cpath%20d%3D%22M18%2026%20C18%2014%2046%2014%2046%2026%20C46%2020%2038%2017%2032%2017%20C26%2017%2018%2020%2018%2026%20Z%22%20fill%3D%22%2309090b%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23d99b6c%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
    { side: "right", name: "player_o6GgJ", bal: 60752,  badge: "LUCKY",  av: "jm_assets/avatars/player-04.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23059669%22/%3E%3Cpath%20d%3D%22M14%2048%20C12%2022%2020%2010%2032%2010%20C44%2010%2052%2022%2050%2048%20L45%2048%20L45%2028%20C40%2022%2024%2022%2019%2028%20L19%2048%20Z%22%20fill%3D%22%23292524%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23f7ccb0%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
    { side: "right", name: "Push.Meena",   bal: 39838,  badge: "",       av: "jm_assets/avatars/player-05.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%230284c7%22/%3E%3Cpath%20d%3D%22M18%2026%20C18%2014%2046%2014%2046%2026%20C46%2020%2038%2017%2032%2017%20C26%2017%2018%2020%2018%2026%20Z%22%20fill%3D%22%2327272a%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23f1c29b%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
    { side: "right", name: "Mr. Dev",      bal: 50713,  badge: "",       av: "jm_assets/avatars/player-06.png", fb: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23d97706%22/%3E%3Cpath%20d%3D%22M18%2026%20C18%2014%2046%2014%2046%2026%20C46%2020%2038%2017%2032%2017%20C26%2017%2018%2020%2018%2026%20Z%22%20fill%3D%22%2318181b%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23e0a97d%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E" },
  ];

  const chipObjFor = amt => { for (let i = JM_CHIPS.length - 1; i >= 0; i--) if (amt >= JM_CHIPS[i].val) return JM_CHIPS[i]; return JM_CHIPS[0]; };
  const imgEl = (src, alt = "", cls = "", fb = "") => {
    const im = document.createElement("img");
    im.alt = alt; im.draggable = false;
    if (cls) im.className = cls;
    if (fb) im.onerror = () => { im.onerror = null; im.src = fb; };
    im.src = src;
    return im;
  };
  const fmtInt = n => Math.round(Number(n) || 0).toLocaleString("en-US");
  const fmtMoney = n => { const v = Math.round((Number(n) || 0) * 100) / 100; return v % 1 === 0 ? v.toLocaleString("en-US") : v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  let alive = true, selectedChip = 10, phase = "betting", countdown = 14, crowdCount = 1078, hotIdx = 2;
  let myBets = [0,0,0,0,0,0], totalBets = [0,0,0,0,0,0], lastRoundBets = [0,0,0,0,0,0], boxChipNodes = [[],[],[],[],[],[]];
  const timers = [], intervals = [];
  const after = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
  const every = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); intervals.push(id); return id; };

  const shell = el("section", "jm-shell");
  const topBar = el("header", "jm-topbar");
  const topLeft = el("div", "jm-top-left");
  const backBtn = button("", closeHubScreen); backBtn.className = "jm-round-btn";
  backBtn.append(imgEl("jm_assets/icon-back.svg", "<", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%2215%2018%209%2012%2015%206%22/%3E%3C/svg%3E"));
  const infoBtn = button("i", openRulesModal); infoBtn.className = "jm-round-btn";
  const bonusPill = button("", () => showToast("Cashback Bonus: 0.0%")); bonusPill.className = "jm-bonus-pill";
  bonusPill.innerHTML = `<span>🎲</span><span class="jm-bonus-txt"><strong>₹5</strong><small>0.0%</small></span>`;
  topLeft.append(backBtn, infoBtn, bonusPill);

  const dealerStage = el("div", "jm-dealer-stage");
  const timerBadge = el("div", "jm-timer-badge"); const timerNumEl = el("strong", "", "14"); timerBadge.append(timerNumEl);
  const dealerBust = el("div", "jm-dealer-bust");
  dealerBust.append(imgEl("jm_assets/characters/dealer-host.png", "Dealer", "jm-dealer-img", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23581c87%22/%3E%3Cpath%20d%3D%22M14%2048%20C12%2022%2020%2010%2032%2010%20C44%2010%2052%2022%2050%2048%20L45%2048%20L45%2028%20C40%2022%2024%2022%2019%2028%20L19%2048%20Z%22%20fill%3D%22%231c1917%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23f5c29b%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E"));
  const diceCupEl = el("div", "jm-dice-cup"); diceCupEl.innerHTML = `<div class="jm-cup-rim"></div><div class="jm-cup-body"></div><div class="jm-cup-base"></div>`;
  dealerStage.append(timerBadge, dealerBust, diceCupEl);

  const topRight = el("div", "jm-top-right");
  const addCashBtn = button("", () => openAddCashScreen(500, openJhandiMundaArena)); addCashBtn.className = "jm-add-pill";
  addCashBtn.innerHTML = `<span class="jm-add-coin">₹</span><span class="jm-add-txt"><strong>ADD</strong><small>teenpatti.com</small></span>`;
  const menuBtn = button("≡", () => { soundVolume = soundVolume ? 0 : 80; musicVolume = musicVolume ? 0 : 80; store("codexmaster-sound", soundVolume); store("codexmaster-music", musicVolume); showToast(soundVolume ? "Sound ON" : "Muted"); });
  menuBtn.className = "jm-round-btn";
  topRight.append(addCashBtn, menuBtn);
  topBar.append(topLeft, dealerStage, topRight);

  const arena = el("div", "jm-arena");
  const leftCol = el("div", "jm-seats-col"), rightCol = el("div", "jm-seats-col");
  const THROWABLES = ["🌹", "🔫", "🍻", "🍅", "💋"];
  const seatWidgets = SEAT_DATA.map(s => {
    const card = el("div", "jm-seat");
    const tag = el("div", "jm-seat-tag" + (s.badge === "LUCKY" ? " is-lucky" : ""));
    if (s.badge === "WINNER") tag.append(imgEl("jm_assets/icon-crown.svg", "", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20d%3D%22M3%2018L2%208l5%204%205-7%205%207%205-4-1%2010H3z%22%20fill%3D%22%23fde047%22/%3E%3C/svg%3E"), el("span", "", "WINNER"));
    else if (s.badge) tag.textContent = s.badge;
    tag.hidden = !s.badge;
    const avWrap = button("", () => throwGift(playerAv, avWrap, THROWABLES[Math.floor(Math.random() * THROWABLES.length)]));
    avWrap.className = "jm-seat-av-btn";
    avWrap.append(
      imgEl(s.av, s.name, "jm-seat-av", s.fb),
      imgEl("jm_assets/components/player-ring.svg", "", "jm-seat-ring", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22none%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%223%22/%3E%3C/svg%3E")
    );
    const balEl = el("div", "jm-seat-bal", `₹ ${fmtInt(s.bal)}`);
    const winFloat = el("div", "jm-seat-win-float", ""); winFloat.hidden = true;
    card.append(tag, avWrap, el("div", "jm-seat-name", s.name), balEl, winFloat);
    (s.side === "left" ? leftCol : rightCol).append(card);
    return { data: s, avWrap, balEl, winFloat };
  });

  // Exact 60837.png board-panel.svg with automatic inline SVG board fallback
  const boardFrame = el("div", "jm-board-frame");
  boardFrame.append(imgEl("jm_assets/board/board-panel.svg", "Board", "jm-board-bg", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20900%20460%22%20preserveAspectRatio%3D%22none%22%3E%0A%0A%3Cdefs%3E%0A%20%20%3CradialGradient%20id%3D%22feltGrad%22%20cx%3D%2250%25%22%20cy%3D%2245%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23147a52%22/%3E%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%230a4f34%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e1e%22/%3E%0A%20%20%3C/radialGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22goldRim%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef08a%22/%3E%3Cstop%20offset%3D%2230%25%22%20stop-color%3D%22%23eab308%22/%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23a16207%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22redVelvet%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ef4444%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23b91c1c%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237f1d1d%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22greenJewel%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%0A%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322c55e%22/%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%2315803d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23052e16%22/%3E%0A%20%20%3C/linearGradient%3E%0A%20%20%3Cg%20id%3D%22sym-crown%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-46%2C28%20L-52%2C-18%20L-24%2C4%20L0%2C-34%20L24%2C4%20L52%2C-18%20L46%2C28%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cellipse%20cx%3D%220%22%20cy%3D%2233%22%20rx%3D%2246%22%20ry%3D%228%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C-10%209%2C3%200%2C16%20-9%2C3%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-52%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-39%22%20r%3D%226%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2252%22%20cy%3D%22-22%22%20r%3D%225%22%20fill%3D%22%23ef4444%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%222.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flower%22%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%22-28%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%2217%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-17%22%20cy%3D%2223%22%20r%3D%2220%22/%3E%3Ccircle%20cx%3D%22-27%22%20cy%3D%22-9%22%20r%3D%2220%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2214%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%226%22%20fill%3D%22%23fef08a%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%2238%22%20cy%3D%22-24%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%3Ccircle%20cx%3D%22-38%22%20cy%3D%2224%22%20r%3D%224%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-leaf%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-34%2C36%20Q-4%2C8%2036%2C-36%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%20%20%3Cg%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-22%2C24%20C-38%2C14%20-36%2C-4%20-20%2C-8%20C-14%2C6%20-16%2C16%20-22%2C24%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-6%2C8%20C-24%2C-4%20-20%2C-22%20-4%2C-26%20C2%2C-12%200%2C0%20-6%2C8%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2C-10%20C-6%2C-22%20-2%2C-38%2014%2C-42%20C20%2C-28%2018%2C-18%2012%2C-10%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M-16%2C22%20C-2%2C36%2016%2C32%2020%2C16%20C6%2C10%20-6%2C14%20-16%2C22%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M2%2C4%20C16%2C18%2034%2C14%2038%2C-2%20C24%2C-8%2012%2C-4%202%2C4%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M20%2C-14%20C34%2C-2%2048%2C-8%2050%2C-22%20C36%2C-26%2028%2C-22%2020%2C-14%20Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M34%2C-34%20C26%2C-48%2038%2C-56%2048%2C-46%20C48%2C-36%2042%2C-32%2034%2C-34%20Z%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-spade%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-44%20C-24%2C-18%20-46%2C-2%20-46%2C16%20C-46%2C31%20-33%2C40%20-18%2C40%20C-10%2C40%20-5%2C36%20-2%2C31%20L-10%2C48%20L10%2C48%20L2%2C31%20C5%2C36%2010%2C40%2018%2C40%20C33%2C40%2046%2C31%2046%2C16%20C46%2C-2%2024%2C-18%200%2C-44%20Z%22%20fill%3D%22url%28%23greenJewel%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-16%2C16%20C-16%2C4%20-4%2C4%200%2C14%20C4%2C4%2016%2C4%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-fleur%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M0%2C-46%20C12%2C-28%2014%2C-10%206%2C6%20L-6%2C6%20C-14%2C-10%20-12%2C-28%200%2C-46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-6%2C4%20C-24%2C-12%20-44%2C-4%20-40%2C16%20C-37%2C28%20-22%2C28%20-14%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M6%2C4%20C24%2C-12%2044%2C-4%2040%2C16%20C37%2C28%2022%2C28%2014%2C16%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-10%2C16%20L10%2C16%20L0%2C46%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%20%20%3Crect%20x%3D%22-22%22%20y%3D%226%22%20width%3D%2244%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Cg%20id%3D%22sym-flag%22%3E%0A%20%20%20%20%3Crect%20x%3D%22-34%22%20y%3D%22-42%22%20width%3D%228%22%20height%3D%2284%22%20rx%3D%224%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%22-45%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22-30%22%20cy%3D%2243%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22%20stroke%3D%22%2378350f%22%20stroke-width%3D%222%22/%3E%0A%20%20%20%20%3Cpath%20d%3D%22M-26%2C-36%20C-4%2C-44%2018%2C-26%2042%2C-36%20L34%2C12%20C12%2C22%20-8%2C4%20-26%2C14%20Z%22%20fill%3D%22url%28%23redVelvet%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%224.5%22%20stroke-linejoin%3D%22round%22/%3E%0A%20%20%20%20%3Ccircle%20cx%3D%227%22%20cy%3D%22-12%22%20r%3D%227%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%20%20%3C/g%3E%0A%3C/defs%3E%0A%0A%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%22892%22%20height%3D%22452%22%20rx%3D%2242%22%20fill%3D%22url%28%23goldRim%29%22/%3E%0A%3Crect%20x%3D%2211%22%20y%3D%2211%22%20width%3D%22878%22%20height%3D%22438%22%20rx%3D%2236%22%20fill%3D%22%2306281b%22/%3E%0A%3Crect%20x%3D%2216%22%20y%3D%2216%22%20width%3D%22868%22%20height%3D%22428%22%20rx%3D%2232%22%20fill%3D%22url%28%23feltGrad%29%22%20stroke%3D%22url%28%23goldRim%29%22%20stroke-width%3D%223%22/%3E%0A%3Cline%20x1%3D%22300%22%20y1%3D%2218%22%20x2%3D%22300%22%20y2%3D%22442%22%20stroke%3D%22%23eab308%22%20stroke-opacity%3D%220.35%22%20stroke-width%3D%222%22/%3E%0A%3Cline%20x1%3D%22600%22%20y1%3D%2218%22%20x2%3D%22600%22%20y2%3D%22442%22%20stroke%3D%22%23eab308%22%20stroke-opacity%3D%220.35%22%20stroke-width%3D%222%22/%3E%0A%3Cline%20x1%3D%2218%22%20y1%3D%22230%22%20x2%3D%22882%22%20y2%3D%22230%22%20stroke%3D%22%23eab308%22%20stroke-opacity%3D%220.35%22%20stroke-width%3D%222%22/%3E%0A%3Cuse%20href%3D%22%23sym-crown%22%20transform%3D%22translate%28108%2C115%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-crown%22%20transform%3D%22translate%28204%2C119%29%20scale%280.86%29%22/%3E%3C/g%3E%3Cuse%20href%3D%22%23sym-flower%22%20transform%3D%22translate%28408%2C115%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-flower%22%20transform%3D%22translate%28504%2C119%29%20scale%280.86%29%22/%3E%3C/g%3E%3Cuse%20href%3D%22%23sym-leaf%22%20transform%3D%22translate%28708%2C115%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-leaf%22%20transform%3D%22translate%28804%2C119%29%20scale%280.86%29%22/%3E%3C/g%3E%3Cuse%20href%3D%22%23sym-spade%22%20transform%3D%22translate%28108%2C345%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-spade%22%20transform%3D%22translate%28204%2C349%29%20scale%280.86%29%22/%3E%3C/g%3E%3Cuse%20href%3D%22%23sym-fleur%22%20transform%3D%22translate%28408%2C345%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-fleur%22%20transform%3D%22translate%28504%2C349%29%20scale%280.86%29%22/%3E%3C/g%3E%3Cuse%20href%3D%22%23sym-flag%22%20transform%3D%22translate%28708%2C345%29%20scale%280.95%29%22/%3E%3Cg%20opacity%3D%220.22%22%3E%3Cuse%20href%3D%22%23sym-flag%22%20transform%3D%22translate%28804%2C349%29%20scale%280.86%29%22/%3E%3C/g%3E%0A%3C/svg%3E"));
  const boardGrid = el("div", "jm-board-grid");
  const boxWidgets = JM_BOXES.map((sym, idx) => {
    const cell = el("div", "jm-box");
    const counterEl = el("div", "jm-box-counter", "0/0");
    const hotStar = el("div", "jm-hot-star");
    hotStar.append(imgEl("jm_assets/icon-star.svg", "★", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpolygon%20points%3D%2212%2C2%2015%2C9%2022%2C9%2016.5%2C14%2018.5%2C21%2012%2C17%205.5%2C21%207.5%2C14%202%2C9%209%2C9%22%20fill%3D%22%23ef4444%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%221.8%22/%3E%3C/svg%3E"));
    hotStar.hidden = idx !== hotIdx;
    const chipsLayer = el("div", "jm-box-chips"), diceLayer = el("div", "jm-box-dice");
    const winBanner = el("div", "jm-win-banner"); winBanner.hidden = true;
    const histStrip = el("div", "jm-box-hist");
    cell.append(counterEl, hotStar, chipsLayer, diceLayer, winBanner, histStrip);
    cell.addEventListener("click", () => placeUserBet(idx));
    boardGrid.append(cell);
    return { sym, cell, counterEl, hotStar, chipsLayer, diceLayer, winBanner, histStrip };
  });
  const betStopsBanner = el("div", "jm-bet-stops"); betStopsBanner.hidden = true; betStopsBanner.innerHTML = `<span>Bet Stops</span>`;
  boardGrid.append(betStopsBanner); boardFrame.append(boardGrid);
  arena.append(leftCol, boardFrame, rightCol);

  const footer = el("footer", "jm-footer"), footLeft = el("div", "jm-foot-left");
  const chatBtn = button("", () => showToast("Table chat ready!")); chatBtn.className = "jm-icon-circle";
  chatBtn.append(imgEl("jm_assets/icon-chat.svg", "Chat", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22%23e2e8f0%22%3E%3Cpath%20d%3D%22M20%202H4c-1.1%200-2%20.9-2%202v18l4-4h14c1.1%200%202-.9%202-2V4c0-1.1-.9-2-2-2z%22/%3E%3C/svg%3E"));
  const crowdBtn = button("", () => showToast(`${fmtInt(crowdCount)} players online`)); crowdBtn.className = "jm-crowd-btn";
  const crowdNumEl = el("span", "", String(crowdCount)); crowdBtn.append(el("span", "", "👥"), crowdNumEl);
  const playerBox = el("div", "jm-player-box");
  const playerAv = imgEl(profile?.photo || "jm_assets/avatars/player-01.png", "Player", "jm-player-av", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23dc2626%22/%3E%3Cpath%20d%3D%22M18%2026%20C18%2014%2046%2014%2046%2026%20C46%2020%2038%2017%2032%2017%20C26%2017%2018%2020%2018%2026%20Z%22%20fill%3D%22%2318181b%22/%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2227%22%20r%3D%2212%22%20fill%3D%22%23eab68d%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2226%22%20r%3D%221.4%22%20fill%3D%22%23111%22/%3E%3Cpath%20d%3D%22M28%2032%20Q32%2035%2036%2032%22%20fill%3D%22none%22%20stroke%3D%22%237f1d1d%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M13%2060%20C16%2045%2024%2041%2032%2041%20C40%2041%2048%2045%2051%2060%20Z%22%20fill%3D%22%231e293b%22/%3E%3C/svg%3E");
  const playerMeta = el("div", "jm-player-meta");
  const playerBalEl = el("span", "jm-player-bal", `₹ ${fmtMoney(totalRs())}`); playerBalEl.id = "jm-wallet-bal";
  playerMeta.append(el("strong", "", profile?.name || "player_E..."), playerBalEl);
  playerBox.append(playerAv, playerMeta); footLeft.append(chatBtn, crowdBtn, playerBox);

  const chipsDock = el("div", "jm-chips-dock");
  const chipBtns = JM_CHIPS.map(ch => {
    const b = button("", () => { selectedChip = ch.val; chipBtns.forEach(({ btn, val }) => btn.classList.toggle("is-selected", val === ch.val)); playCsSfx("rr_sfx_chip_select", 0.9, 25); });
    b.className = "jm-chip-btn" + (ch.val === selectedChip ? " is-selected" : "");
    b.append(imgEl(ch.img, ch.lbl, "", ch.fb));
    chipsDock.append(b);
    return { btn: b, val: ch.val };
  });
  const footRight = el("div", "jm-foot-left");
  const repeatBtn = button("", repeatPreviousBets); repeatBtn.className = "jm-repeat-btn"; repeatBtn.innerHTML = `<span>↻</span><span>Repeat</span>`;
  const chartBtn = button("", openRulesModal); chartBtn.className = "jm-icon-circle";
  chartBtn.append(imgEl("jm_assets/icon-chart.svg", "Stats", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222.6%22%20stroke-linecap%3D%22round%22%3E%3Cpolyline%20points%3D%2222%207%2013.5%2015.5%208.5%2010.5%202%2017%22/%3E%3Cpolyline%20points%3D%2216%207%2022%207%2022%2013%22/%3E%3C/svg%3E"));
  footRight.append(repeatBtn, chartBtn);
  footer.append(footLeft, chipsDock, footRight);

  const flyLayer = el("div", "jm-fly-layer"), toastEl = el("div", "jm-toast", ""); toastEl.hidden = true;
  shell.append(topBar, arena, footer, flyLayer, toastEl);
  hubScreen.replaceChildren(shell); hubScreen.hidden = false;

  function showToast(msg) { toastEl.textContent = msg; toastEl.hidden = false; after(() => { if (toastEl.textContent === msg) toastEl.hidden = true; }, 1700); }
  function renderBoxHistories() {
    boxWidgets.forEach((bw, idx) => {
      bw.hotStar.hidden = idx !== hotIdx;
      bw.histStrip.replaceChildren(...bw.sym.hist.slice(-10).map(tok => el("span", `jm-h-slot ${tok !== "X" ? "is-win" : "is-loss"}`, tok)));
    });
  }
  function syncCounters() {
    boxWidgets.forEach((bw, idx) => { bw.counterEl.textContent = `${fmtInt(myBets[idx])}/${fmtInt(totalBets[idx])}`; });
    playerBalEl.textContent = `₹ ${fmtMoney(totalRs())}`;
    repeatBtn.disabled = phase !== "betting" || !lastRoundBets.some(v => v > 0);
    renderPoints();
  }
  function addChipToBox(idx, amt) {
    const bw = boxWidgets[idx]; if (!bw) return;
    const ch = chipObjFor(amt);
    const chip = imgEl(ch.img, "", "jm-placed-chip", ch.fb);
    chip.style.transform = `translate(${((Math.random()-0.5)*36).toFixed(1)}px, ${((Math.random()-0.5)*28).toFixed(1)}px) rotate(${Math.round((Math.random()-0.5)*30)}deg)`;
    bw.chipsLayer.append(chip); boxChipNodes[idx].push(chip);
    if (boxChipNodes[idx].length > 26) boxChipNodes[idx].shift()?.remove();
  }
  function flyChip(fromEl, toEl, chObj, delayMs = 0) {
    const fr = fromEl?.getBoundingClientRect?.(), trRect = toEl?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width * 0.5 - 11, sy = fr.top + fr.height * 0.5 - 11;
    const ex = trRect.left + trRect.width * (0.52 + Math.random() * 0.32) - 11, ey = trRect.top + trRect.height * (0.30 + Math.random() * 0.36) - 11;
    const tok = imgEl(chObj.img, "", "jm-fly-chip", chObj.fb); flyLayer.append(tok);
    const anim = tok.animate?.([{ transform: `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) scale(.9)`, opacity: .96 }, { transform: `translate3d(${((sx+ex)*0.5).toFixed(1)}px,${(Math.min(sy,ey)-18).toFixed(1)}px,0) scale(1.12)`, opacity: 1, offset: .5 }, { transform: `translate3d(${ex.toFixed(1)}px,${ey.toFixed(1)}px,0) scale(.85)`, opacity: .35 }], { duration: 340, delay: delayMs, fill: "forwards" });
    if (anim) anim.onfinish = () => tok.remove(); else tok.remove();
  }
  function throwGift(fromEl, toEl, emoji) {
    const fr = fromEl?.getBoundingClientRect?.(), trRect = toEl?.getBoundingClientRect?.();
    if (!fr?.width || !trRect?.width) return;
    const sx = fr.left + fr.width * 0.5 - 14, sy = fr.top + fr.height * 0.5 - 14;
    const ex = trRect.left + trRect.width * 0.5 - 14, ey = trRect.top + trRect.height * 0.5 - 14;
    const gift = el("div", "jm-gift-proj", emoji); flyLayer.append(gift);
    const anim = gift.animate?.([{ transform: `translate3d(${sx}px,${sy}px,0) scale(.7)` }, { transform: `translate3d(${(sx+ex)*0.5}px,${Math.min(sy,ey)-34}px,0) scale(1.25) rotate(18deg)`, offset: .5 }, { transform: `translate3d(${ex}px,${ey}px,0) scale(1.35)` }], { duration: 520, fill: "forwards" });
    if (anim) anim.onfinish = () => gift.remove(); else gift.remove();
  }
  function placeUserBet(idx) {
    if (phase !== "betting") { showToast("Bet Stops — wait for next round"); return; }
    if (totalRs() < selectedChip) { showToast(tr("Insufficient cash!")); return; }
    wallet.cash = Math.round((wallet.cash - selectedChip) * 100) / 100;
    myBets[idx] += selectedChip; totalBets[idx] += selectedChip; saveWallet();
    flyChip(chipBtns.find(c => c.val === selectedChip)?.btn || playerBox, boxWidgets[idx].cell, chipObjFor(selectedChip));
    addChipToBox(idx, selectedChip); playCsSfx("rr_sfx_chip_place", 0.9, 25); syncCounters();
  }
  function repeatPreviousBets() {
    if (phase !== "betting") return;
    const sumPrev = lastRoundBets.reduce((a, b) => a + b, 0);
    if (sumPrev <= 0 || totalRs() < sumPrev) { if (sumPrev > 0) showToast(tr("Insufficient cash!")); return; }
    wallet.cash = Math.round((wallet.cash - sumPrev) * 100) / 100; saveWallet();
    lastRoundBets.forEach((amt, idx) => { if (amt > 0) { myBets[idx] += amt; totalBets[idx] += amt; addChipToBox(idx, amt); flyChip(repeatBtn, boxWidgets[idx].cell, chipObjFor(amt)); } });
    playCsSfx("rr_sfx_chip_place", 0.95, 30); syncCounters();
  }
  function rollAndSettleRound() {
    if (phase !== "betting") return;
    phase = "rolling"; lastRoundBets = [...myBets]; syncCounters();
    betStopsBanner.hidden = false; betStopsBanner.style.animation = "none"; void betStopsBanner.offsetWidth; betStopsBanner.style.animation = "";
    playCsSfx("rr_sfx_warn", 0.85, 50); after(() => { betStopsBanner.hidden = true; }, 1350);
    after(() => { diceCupEl.classList.add("is-shaking"); playCsSfx("rr_sfx_wheel_spin", 0.9, 50); }, 500);
    after(() => {
      diceCupEl.classList.remove("is-shaking"); playCsSfx("rr_sfx_ball_drop", 0.95, 50);
      const rolled = Array.from({ length: 6 }, () => Math.floor(Math.random() * 6));
      const counts = [0,0,0,0,0,0]; rolled.forEach(s => counts[s]++);
      const cupRect = diceCupEl.getBoundingClientRect?.();

      rolled.forEach((symIdx, dOrder) => {
        const bw = boxWidgets[symIdx];
        const pool = SYMBOL_DICE[symIdx] || ["die-01"];
        const dieId = pool[Math.floor(Math.random() * pool.length)];
        const dir = BOX_DIRS[symIdx] || "down";
        const svgFace = FACE_FALLBACKS[symIdx];
        const dieImg = document.createElement("img");
        dieImg.alt = JM_BOXES[symIdx].name;
        dieImg.draggable = false;
        dieImg.className = "jm-kit-die";
        let usingSvgFallback = false;
        dieImg.onerror = () => {
          dieImg.onerror = null;
          usingSvgFallback = true;
          dieImg.classList.add("is-svg-die");
          dieImg.src = svgFace;
        };
        dieImg.src = `jm_assets/dice/gif/${dieId}/${dir}.gif`;
        bw.diceLayer.append(dieImg);

        const dRect = dieImg.getBoundingClientRect?.();
        if (cupRect?.width && dRect?.width && dieImg.animate) {
          const dx = (cupRect.left + cupRect.width * 0.5) - (dRect.left + dRect.width * 0.5);
          const dy = (cupRect.top + cupRect.height * 0.5) - (dRect.top + dRect.height * 0.5);
          dieImg.animate([
            { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(.38) rotate(-320deg)`, opacity: .25 },
            { transform: `translate(${(dx*.22).toFixed(1)}px,${(dy*.22-26).toFixed(1)}px) scale(1.18) rotate(35deg)`, opacity: 1, offset: .65 },
            { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 }
          ], { duration: 580, delay: dOrder * 65, easing: "cubic-bezier(.22,.85,.34,1)", fill: "backwards" });
        }
        after(() => {
          if (!usingSvgFallback) {
            dieImg.onerror = () => { dieImg.onerror = null; dieImg.classList.add("is-svg-die"); dieImg.src = svgFace; };
            dieImg.src = `jm_assets/dice/${dieId}.png`;
          }
        }, 920 + dOrder * 55);
      });

      after(() => {
        phase = "payout"; let myTotalWin = 0, maxC = 0;
        counts.forEach((cnt, idx) => {
          const bw = boxWidgets[idx];
          if (cnt >= 2) {
            if (cnt > maxC) { maxC = cnt; hotIdx = idx; }
            bw.cell.classList.add("is-winner-box");
            bw.winBanner.replaceChildren(
              imgEl("jm_assets/icon-spark.svg", "", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpolygon%20points%3D%2212%2C1%2014.5%2C9.5%2023%2C12%2014.5%2C14.5%2012%2C23%209.5%2C14.5%201%2C12%209.5%2C9.5%22%20fill%3D%22%23fef08a%22/%3E%3C/svg%3E"),
              el("span", "", `WIN x${cnt}`),
              imgEl("jm_assets/icon-spark.svg", "", "", "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpolygon%20points%3D%2212%2C1%2014.5%2C9.5%2023%2C12%2014.5%2C14.5%2012%2C23%209.5%2C14.5%201%2C12%209.5%2C9.5%22%20fill%3D%22%23fef08a%22/%3E%3C/svg%3E")
            );
            bw.winBanner.hidden = false;
            bw.sym.hist.push(String(cnt));
            if (myBets[idx] > 0) myTotalWin += myBets[idx] * cnt;
          } else {
            bw.sym.hist.push("X");
            while (boxChipNodes[idx].length) boxChipNodes[idx].pop()?.remove();
          }
          if (bw.sym.hist.length > 16) bw.sym.hist = bw.sym.hist.slice(-16);
        });
        renderBoxHistories();
        const seatWins = [900, 0, 32000, 2100, 3000, 12000];
        seatWidgets.forEach((sw, sIdx) => {
          const wAmt = Math.random() > 0.35 ? seatWins[sIdx] : 0;
          if (wAmt > 0) {
            sw.data.bal += wAmt; sw.balEl.textContent = `₹ ${fmtInt(sw.data.bal)}`; sw.winFloat.textContent = `+${wAmt}`; sw.winFloat.hidden = false;
            for (let k = 0; k < 4; k++) flyChip(boxWidgets[hotIdx]?.cell || boardGrid, sw.avWrap, JM_CHIPS[2], k * 70);
            after(() => { sw.winFloat.hidden = true; }, 2800);
          }
        });
        if (Math.random() > 0.3) after(() => throwGift(seatWidgets[Math.floor(Math.random()*3)].avWrap, seatWidgets[3+Math.floor(Math.random()*3)].avWrap, THROWABLES[Math.floor(Math.random()*THROWABLES.length)]), 1400);
        if (myTotalWin > 0) {
          wallet.cash = Math.round((wallet.cash + myTotalWin) * 100) / 100; saveWallet(); playCsSfx("rr_sfx_big_win", 1.0, 80); showToast(`YOU WIN ₹${fmtMoney(myTotalWin)}!`);
          for (let k = 0; k < 6; k++) flyChip(boxWidgets[hotIdx]?.cell || boardGrid, playerAv, JM_CHIPS[3], k * 75);
        } else playCsSfx("rr_sfx_win", 0.75, 80);
        syncCounters();
        after(() => beginBettingRound(), 4400);
      }, 1150);
    }, 1300);
  }
  function beginBettingRound() {
    phase = "betting"; countdown = 14; myBets = [0,0,0,0,0,0]; totalBets = [0,0,0,0,0,0]; boxChipNodes = [[],[],[],[],[],[]];
    boxWidgets.forEach(bw => { bw.cell.classList.remove("is-winner-box"); bw.winBanner.hidden = true; bw.chipsLayer.replaceChildren(); bw.diceLayer.replaceChildren(); });
    timerNumEl.textContent = "14"; crowdCount = 1075 + Math.floor(Math.random() * 12); crowdNumEl.textContent = String(crowdCount);
    syncCounters(); playCsSfx("rr_sfx_round_start", 0.85, 80);
  }
  const CROWD_VALS = [10, 10, 50, 100, 100, 1000];
  every(() => {
    if (phase !== "betting") return;
    const burst = 4 + Math.floor(Math.random() * 5);
    for (let i = 0; i < burst; i++) {
      const bIdx = Math.floor(Math.random() * 6), val = CROWD_VALS[Math.floor(Math.random() * CROWD_VALS.length)];
      totalBets[bIdx] += val; addChipToBox(bIdx, val);
      const srcEl = (i % 3 === 0) ? seatWidgets[Math.floor(Math.random() * seatWidgets.length)].avWrap : crowdBtn;
      if (flyLayer.children.length < 28) flyChip(srcEl, boxWidgets[bIdx].cell, chipObjFor(val), i * 45);
    }
    playCsSfx("rr_sfx_chip_place", 0.30, 260); syncCounters();
  }, 460);
  every(() => {
    if (phase !== "betting") return;
    countdown -= 1;
    if (countdown <= 0) { timerNumEl.textContent = "0"; rollAndSettleRound(); return; }
    timerNumEl.textContent = String(countdown);
    playCsSfx(countdown <= 3 ? "rr_sfx_warn" : "rr_sfx_tick", 0.55, 200);
  }, 1000);
  function openRulesModal() {
    const dlg = el("dialog", "rr-modal"), hd = el("div", "rr-modal-head"), xBtn = button("✕", () => dlg.close());
    xBtn.className = "rr-modal-close"; hd.append(el("h3", "", tr("Jhandi Munda Rules")), xBtn);
    const body = el("div", "");
    [["6 Dice Rolled", "Crown, Flower, Leaf, Spade, Fleur-de-lis, Flag"], ["2 Matching Dice", "2x Payout"], ["3 Matching Dice", "3x Payout"], ["4 Matching Dice", "4x Payout"], ["5 Matching Dice", "5x Payout"], ["6 Matching Dice", "6x Payout"]].forEach(([k, v]) => {
      const r = el("div", "rr-list-row"); r.append(el("span", "", k), el("strong", "", v)); body.append(r);
    });
    dlg.append(hd, body); shell.append(dlg); dlg.addEventListener("close", () => dlg.remove(), { once: true }); dlg.showModal();
  }
  hubCleanup = () => { alive = false; while (timers.length) clearTimeout(timers.pop()); while (intervals.length) clearInterval(intervals.pop()); flyLayer.replaceChildren(); setHrBgm(""); };
  renderBoxHistories(); beginBettingRound();
}

function openTeenPattiLobby(initialTab = "Teen Patti") {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = null;
  hubScreen.className = "hub-tplobby";
  inGameMusic = false;
  preloadTpAudio();
  syncMusic();

  let activeTab = initialTab;
  let activeSide = "Teen Patti";
  const topTabs = ["Teen Patti", "AK47", "Muflis", "Pot Blind", "Zandu", "Practice"];
  const sideCategories = [
    { id: "Teen Patti", label: "Teen Patti", icon: "tp_assets/cat_teen_patti.png", targetTab: "Teen Patti" },
    { id: "Andar Bahar", label: "Andar Bahar", icon: "tp_assets/cat_andar_bahar.png", targetTab: "Teen Patti" },
    { id: "Point Rummy", label: "Point Rummy", icon: "tp_assets/cat_point_rummy.png", targetTab: "Teen Patti" },
    { id: "Texas Hold'em", label: "Texas Hold'em", icon: "tp_assets/cat_texas_holdem.png", targetTab: "Teen Patti" },
    { id: "More Games", label: "More Games", icon: "tp_assets/cat_more_games.png", exit: true },
  ];
  const cashTables = [
    { boot: 0.3, min: 5, best: true, players: 8479 },
    { boot: 0.5, min: 30, best: false, players: 8010 },
    { boot: 1, min: 100, best: false, players: 4062 },
    { boot: 3, min: 200, best: false, players: 1802 },
    { boot: 10, min: 500, best: false, players: 1140 },
    { boot: 20, min: 1000, best: false, players: 642 },
    { boot: 50, min: 2500, best: false, players: 318 },
  ];
  const practiceTables = [
    { type: "AK47", boot: 1, min: 0, best: false, players: 52 },
    { type: "Muflis", boot: 1, min: 0, best: false, players: 52 },
    { type: "Pot Blind", boot: 1, min: 0, best: false, players: 62 },
    { type: "Zandu", boot: 1, min: 0, best: true, players: 52 },
  ];
  const fmtLobbyRs = formatTpAmount;
  const imgNode = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src;
    im.alt = alt;
    if (cls) im.className = cls;
    return im;
  };

  const frame = el("div", "tp-frame");
  const topBar = el("header", "tp-lobby-top");
  const brandBtn = button("", closeHubScreen);
  brandBtn.className = "tp-brand-btn";
  brandBtn.setAttribute("aria-label", tr("Return to lobby"));
  brandBtn.append(imgNode("tp_assets/lobby_logo.png", tr("Teen Patti Royale"), "tp-brand-logo"));

  const topCenter = el("div", "tp-top-center");
  const walletBar = el("div", "tp-wallet-bar");
  const coinArt = imgNode("tp_assets/coin_gold.png", "₹", "tp-coin-ico");
  const balText = el("span", "tp-bal-txt", `₹ ${fmtLobbyRs(totalRs())}`);
  balText.id = "tp-lobby-bal";
  const addBtn = button(`+ ${tr("Add Cash")}`, () => openAddCashScreen(500, () => openTeenPattiLobby(activeTab)));
  addBtn.className = "tp-top-add";
  walletBar.append(coinArt, balText, addBtn);

  const wdBtn = button(tr("Withdraw"), () => openWithdrawScreen(() => openTeenPattiLobby(activeTab)));
  wdBtn.className = "tp-top-wd";
  topCenter.append(walletBar, wdBtn);

  const rightGroup = el("div", "tp-right-group");
  const notifBtn = button("", () => openEmailModal());
  notifBtn.className = "tp-ico-btn";
  notifBtn.setAttribute("aria-label", tr("Email"));
  notifBtn.append(imgNode("tp_assets/ico_notification.png", tr("Email")));

  const giftBtn = button("", () => openBonusModal());
  giftBtn.className = "tp-ico-btn";
  giftBtn.setAttribute("aria-label", tr("Bonus"));
  giftBtn.append(imgNode("tp_assets/ico_gift.png", tr("Bonus")));

  const lobbyMenu = el("div", "tp-side-menu");
  lobbyMenu.hidden = true;
  lobbyMenu.append(
    button(`≡ ${tr("Menu")}`, () => { lobbyMenu.hidden = true; }),
    button(`ⓘ ${tr("How to play")}`, () => {
      lobbyMenu.hidden = true;
      const p = el("dialog", "tp-notice-modal");
      p.append(
        el("h2", "", tr("How to play")),
        el("p", "", `${tr("Trail > Pure Seq > Sequence > Color > Pair > High card.")} ${tr("Blind bets cost half of Seen bets.")}`),
        (() => {
          const r = el("div", "tp-notice-btns");
          const ok = button(tr("Close"), () => p.close());
          ok.className = "tp-btn-agree";
          r.append(ok);
          return r;
        })()
      );
      hubScreen.append(p);
      p.addEventListener("close", () => p.remove(), { once: true });
      p.showModal();
    }),
    button(`⚙ ${tr("Settings")}`, () => {
      lobbyMenu.hidden = true;
      if (!drawer.open) drawer.showModal();
    }),
    button(`↪ ${tr("Exit to lobby")}`, () => {
      lobbyMenu.hidden = true;
      closeHubScreen();
    })
  );

  const menuBtn = button("", () => { lobbyMenu.hidden = !lobbyMenu.hidden; });
  menuBtn.className = "tp-ico-btn";
  menuBtn.setAttribute("aria-label", tr("More"));
  menuBtn.append(imgNode("tp_assets/ico_menu.png", tr("More")));
  rightGroup.append(notifBtn, giftBtn, menuBtn);
  topBar.append(brandBtn, topCenter, rightGroup);

  const body = el("div", "tp-lobby-body");
  const sidebar = el("aside", "tp-side-list");
  const sideBtns = sideCategories.map(cat => {
    const b = button("", () => {
      if (cat.exit) {
        closeHubScreen();
        return;
      }
      activeSide = cat.id;
      activeTab = cat.targetTab || "Teen Patti";
      renderAll();
    });
    b.className = "tp-side-tile";
    b.append(imgNode(cat.icon, tr(cat.label)), el("span", "", tr(cat.label)));
    sidebar.append(b);
    return [cat.id, b];
  });

  const main = el("section", "tp-main-pane");
  const tabRow = el("div", "tp-tabs");
  const tabBtns = topTabs.map(name => {
    const t = button(tr(name), () => {
      activeTab = name;
      renderAll();
    });
    tabRow.append(t);
    return [name, t];
  });

  const colHead = el("div", "tp-col-head");
  const listWrap = el("div", "tp-rows");
  main.append(tabRow, colHead, listWrap);
  body.append(sidebar, main);
  frame.append(topBar, body, lobbyMenu);

  function renderAll() {
    balText.textContent = `₹ ${fmtLobbyRs(totalRs())}`;
    renderPoints();
    sideBtns.forEach(([id, b]) => b.classList.toggle("active", id === activeSide));
    tabBtns.forEach(([name, b]) => b.classList.toggle("active", name === activeTab));

    const isPractice = activeTab === "Practice";
    colHead.className = isPractice ? "tp-col-head is-practice" : "tp-col-head";
    colHead.replaceChildren(
      ...(isPractice ? [el("span", "", tr("Type"))] : []),
      el("span", "", tr("Boot")),
      el("span", "", tr("Min Buy-in")),
      el("span", "", ""),
      el("span", "", tr("Online Players")),
      el("span", "", "")
    );

    const rows = isPractice ? practiceTables : cashTables;
    listWrap.replaceChildren(...rows.map(row => {
      const card = el("div", isPractice ? "tp-row is-practice" : "tp-row");
      const modeName = isPractice ? row.type : (activeSide === "Teen Patti" ? activeTab : activeSide);
      const canJoin = isPractice || totalRs() >= row.min;
      const badge = el("span", "tp-best-badge");
      if (row.best) {
        badge.append(imgNode("tp_assets/best_match.png", tr("Best Match")));
      }
      const onlineCell = el("span", "tp-r-online");
      onlineCell.append(imgNode("tp_assets/ico_players.png", ""), el("b", "", row.players.toLocaleString("en-US")));
      const btnLabel = row.best ? `${tr("Play Now")} ▶` : tr("Join");
      const joinBtn = button(btnLabel, () => {
        if (canJoin) {
          openTeenPattiTable({ mode: modeName, boot: row.boot, minBuyin: row.min, isPractice });
        } else {
          openAddCashScreen(row.min, () => openTeenPattiLobby(activeTab));
        }
      });
      joinBtn.className = row.best ? "tp-join-btn best" : (canJoin ? "tp-join-btn play" : "tp-join-btn add");
      card.append(
        ...(isPractice ? [el("strong", "tp-r-type", modeName)] : []),
        el("strong", "tp-r-boot", `₹${fmtLobbyRs(row.boot)}`),
        el("span", "tp-r-min", `₹${fmtLobbyRs(row.min)}`),
        badge,
        onlineCell,
        joinBtn
      );
      return card;
    }));
  }

  hubScreen.replaceChildren(frame);
  hubScreen.hidden = false;
  renderAll();
}

function openTeenPattiTable({ mode = "Teen Patti", boot = 0.3, minBuyin = 5, isPractice = false } = {}) {
  stopCountdown();
  hubCleanup();
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  if (dialog.open) { reset(); dialog.close(); }
  hubBackHandler = () => openTeenPattiLobby(isPractice ? "Practice" : mode);
  hubScreen.className = "hub-tptable";
  inGameMusic = true;
  preloadTpAudio();
  syncMusic();

  const rankNames = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"];
  const suitNames = ["spades", "hearts", "diamonds", "clubs"];
  const tpRankCodes = ["a", "2", "3", "4", "5", "6", "7", "8", "9", "10", "j", "q", "k"];
  const tpSuitCodes = ["s", "h", "d", "c"];
  const tpCardFacePath = (rIdx, sIdx) => `tp_assets/card_${tpSuitCodes[sIdx]}_${tpRankCodes[rIdx]}.png`;
  const tpCardBackImg = "tp_assets/card_back.png";
  const tpCrownSpadeSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 72"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbeb"/><stop offset=".45" stop-color="#facc15"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><path d="M12 58 L4 22 L32 38 L60 6 L88 38 L116 22 L108 58 Z" fill="url(#cg)" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/><rect x="12" y="56" width="96" height="10" rx="4" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/><circle cx="60" cy="40" r="14" fill="#2c123c" stroke="#fde047" stroke-width="2"/><path d="M60 30 C64 36 68 39 68 43 C68 46 65 48 62.5 47 C61.5 46.6 60.8 46 60.5 45 L62 49.5 L58 49.5 L59.5 45 C59.2 46 58.5 46.6 57.5 47 C55 48 52 46 52 43 C52 39 56 36 60 30 Z" fill="#facc15"/></svg>');
  const tpMiniCrownSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 42"><defs><linearGradient id="mc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbeb"/><stop offset=".5" stop-color="#facc15"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><path d="M6 34 L4 12 L20 23 L32 5 L44 23 L60 12 L58 34 Z" fill="url(#mc)" stroke="#fef08a" stroke-width="1.8" stroke-linejoin="round"/><rect x="6" y="33" width="52" height="6" rx="3" fill="#d97706" stroke="#fde68a" stroke-width="1.2"/></svg>');
  const tpLaurelSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 38"><g fill="#facc15" stroke="#fef08a" stroke-width=".6"><path d="M22 34 C11 29 7 18 11 4" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="14" cy="29" rx="5" ry="2.4" transform="rotate(-24 14 29)"/><ellipse cx="10" cy="23" rx="5" ry="2.4" transform="rotate(-12 10 23)"/><ellipse cx="8.5" cy="16.5" rx="4.8" ry="2.3" transform="rotate(6 8.5 16.5)"/><ellipse cx="9.5" cy="10" rx="4.5" ry="2.2" transform="rotate(24 9.5 10)"/><ellipse cx="12.5" cy="4.5" rx="4" ry="2" transform="rotate(42 12.5 4.5)"/></g></svg>');
  if (typeof Image === "function") {
    [
      "tp_assets/coin_gold.png", "tp_assets/dealer.png", "tp_assets/winner_banner.png",
      "tp_assets/tbl_surface.png", "tp_assets/tbl_bg.png", "tp_assets/card_back.png",
      "tp_assets/chip_gold.png", "tp_assets/chip_red.png", "tp_assets/chip_blue.png", "tp_assets/chip_green.png",
      "tp_assets/panel_showdown_blank.png", "tp_assets/panel_countdown_blank.png",
      "tp_assets/btn_claim.png", "tp_assets/btn_addcash_blank.png"
    ].forEach(src => { const pre = new Image(); pre.src = src; });
  }
  const oppRoster = [
    { name: "Ram Prasad", av: "tp_assets/av_ram_prasad.png" },
    { name: "player_r9dz6", av: "tp_assets/av_player_r9dz6.png" },
    { name: "Rahul Rathod", av: "tp_assets/av_rahul_rathod.png" },
    { name: "player_FvAhz", av: "tp_assets/av_player_fvahz.png" },
    { name: "Unknown", av: "tp_assets/av_unknown.png" },
    { name: "player_kaZzc", av: "tp_assets/av_player_fvahz.png" },
    { name: "Jignesh K", av: "tp_assets/av_ram_prasad.png" },
    { name: "Vinay_88", av: "tp_assets/av_player_r9dz6.png" },
  ];
  const imgNode = (src, alt = "", cls = "") => {
    const im = document.createElement("img");
    im.src = src;
    im.alt = alt;
    if (cls) im.className = cls;
    return im;
  };
  const fmtRs = formatTpAmount;

  let alive = true;
  const timers = [];
  let turnInterval = null;
  let nextInterval = null;
  const after = (fn, ms) => {
    const id = setTimeout(() => { if (alive) fn(); }, ms);
    timers.push(id);
    return id;
  };
  const stopTurnTimer = () => {
    if (turnInterval) {
      clearInterval(turnInterval);
      turnInterval = null;
    }
    if (typeof seatTimerEls !== "undefined") {
      seatTimerEls.forEach(t => {
        if (!t) return;
        t.sec.hidden = true;
        t.ring.style.setProperty("--tp-p", "100");
        t.ring.classList.remove("is-warn", "is-danger");
        t.sec.classList.remove("is-warn", "is-danger");
      });
    }
  };
  const clearAllTimers = () => {
    stopTurnTimer();
    if (nextInterval) {
      clearInterval(nextInterval);
      nextInterval = null;
    }
    while (timers.length) clearTimeout(timers.pop());
  };
  hubCleanup = () => { alive = false; clearAllTimers(); };

  let practiceCash = 100;
  const getCash = () => isPractice ? practiceCash : totalRs();
  const addCash = delta => {
    if (isPractice) {
      practiceCash = Math.max(0, Math.round((practiceCash + delta) * 100) / 100);
    } else {
      wallet.cash = Math.max(0, Math.round((wallet.cash + delta) * 100) / 100);
      saveWallet();
      renderPoints();
    }
  };

  let pot = 0;
  let shownPot = 0;
  let handEpoch = 0;
  let roundUnit = boot;
  let myRoundSpent = 0;
  let activeHand = false;
  let dealerIdx = 0;
  let turnIdx = 2;
  let userSeen = false;
  let winnerSeatIdx = -1;
  let seats = [];
  let deck = [];

  function rankValue(r) { return r === 0 ? 14 : r + 1; }
  function scoreCombo3(c3) {
    const vals = c3.map(c => rankValue(c.r)).sort((a, b) => b - a);
    const sameSuit = c3[0].s === c3[1].s && c3[1].s === c3[2].s;
    const isTrail = vals[0] === vals[1] && vals[1] === vals[2];
    const isSeq = (vals[0] - 1 === vals[1] && vals[1] - 1 === vals[2]) || (vals[0] === 14 && vals[1] === 3 && vals[2] === 2);
    const seqTop = vals[0] === 14 && vals[1] === 3 && vals[2] === 2 ? 3 : vals[0];
    let cat = 1;
    let label = "High Card";
    if (isTrail) { cat = 6; label = "Trail"; }
    else if (sameSuit && isSeq) { cat = 5; label = "Pure Seq"; }
    else if (isSeq) { cat = 4; label = "Sequence"; }
    else if (sameSuit) { cat = 3; label = "Color"; }
    else if (vals[0] === vals[1] || vals[1] === vals[2]) { cat = 2; label = "Pair"; }
    const kickers = cat === 2 ? (vals[0] === vals[1] ? [vals[0], vals[2], 0] : [vals[1], vals[0], 0]) : (isSeq ? [seqTop, 0, 0] : vals);
    const score = cat * 1e6 + kickers[0] * 1e4 + kickers[1] * 100 + kickers[2];
    return { score, label, cat };
  }
  function evalTpHand(cards3) {
    const isWildMode = mode === "AK47" || mode === "Zandu";
    const isJoker = c => (mode === "AK47" && [0, 12, 3, 6].includes(c.r)) || (mode === "Zandu" && c.r === 10);
    if (isWildMode && cards3.some(isJoker)) {
      let best = scoreCombo3(cards3);
      const jIdxs = cards3.map((c, idx) => isJoker(c) ? idx : -1).filter(x => x >= 0);
      if (jIdxs.length >= 2) return { score: 6141414, label: "Trail", cat: 6 };
      const j = jIdxs[0];
      for (let r = 0; r < 13; r++) {
        for (let s = 0; s < 4; s++) {
          const copy = cards3.map((c, idx) => idx === j ? { r, s } : c);
          const cand = scoreCombo3(copy);
          if (cand.score > best.score) best = cand;
        }
      }
      return best;
    }
    return scoreCombo3(cards3);
  }
  function compareHands(a, b) {
    return mode === "Muflis" ? (b.score - a.score) : (a.score - b.score);
  }

  const frame = el("div", "tp-frame");

  // Top HUD
  const topHud = el("div", "tp-tbl-top");
  const leftHud = el("div", "tp-tbl-left");
  const backHudBtn = button("", () => requestExit(() => openTeenPattiLobby(isPractice ? "Practice" : mode)));
  backHudBtn.className = "tp-circle-img-btn";
  backHudBtn.setAttribute("aria-label", tr("Back"));
  backHudBtn.append(imgNode("tp_assets/btn_back.png", tr("Back")));

  const infoHudBtn = button("", () => {
    const modeNote = mode === "AK47" ? "AK47: A, K, 4, 7 act as wild jokers."
      : mode === "Muflis" ? "Muflis: Lowest 3-card hand wins."
      : mode === "Pot Blind" ? "Pot Blind: Cards stay hidden until Showdown."
      : mode === "Zandu" ? "Zandu: Jacks act as wild jokers."
      : `${tr("Trail > Pure Seq > Sequence > Color > Pair > High card.")} ${tr("Blind bets cost half of Seen bets.")}`;
    showSimplePopup(tr("How to play"), modeNote);
  });
  infoHudBtn.className = "tp-circle-img-btn";
  infoHudBtn.setAttribute("aria-label", tr("How to play"));
  infoHudBtn.append(imgNode("tp_assets/btn_info.png", tr("How to play")));
  leftHud.append(backHudBtn, infoHudBtn);

  const ticker = el("div", "tp-ticker");
  const tickerText = el("span", "tp-ticker-msg");
  function setTickerHtml(player, verb, amt, suffix = "") {
    tickerText.replaceChildren(
      document.createTextNode(`${player} ${verb} `),
      el("b", "", `₹${amt}`),
      ...(suffix ? [document.createTextNode(" "), el("em", "", suffix)] : [])
    );
  }
  setTickerHtml("Player_ZoAnP", "withdraws", "2,000");
  ticker.append(imgNode("tp_assets/ico_sound.png", ""), tickerText);

  const rightHud = el("div", "tp-tbl-right");
  const chatPop = el("div", "tp-chat-pop");
  chatPop.hidden = true;
  for (const phrase of ["Nice hand!", "Play fast!", "Good luck!", "Big pot!", "Well played!", "Watch out!"]) {
    chatPop.append(button(phrase, () => {
      chatPop.hidden = true;
      showChatBubble(phrase);
    }));
  }
  const chatHudBtn = button("", () => { chatPop.hidden = !chatPop.hidden; });
  chatHudBtn.className = "tp-circle-img-btn";
  chatHudBtn.setAttribute("aria-label", tr("Quick Chat"));
  chatHudBtn.append(imgNode("tp_assets/btn_chat.png", tr("Quick Chat")));

  const settingsHudBtn = button("", () => openTableDrawer());
  settingsHudBtn.className = "tp-circle-img-btn";
  settingsHudBtn.setAttribute("aria-label", tr("Settings"));
  settingsHudBtn.append(imgNode("tp_assets/btn_settings.png", tr("Settings")));
  rightHud.append(chatHudBtn, settingsHudBtn);
  topHud.append(leftHud, ticker, rightHud);

  // Oval 3D Table
  const feltStage = el("div", "tp-felt-stage");
  const felt = el("div", "tp-felt");
  const dealerArch = el("div", "tp-dealer-arch");
  const feltBoard = el("div", "tp-felt-board");

  const dealerZone = el("div", "tp-dealer");
  const dealerAv = imgNode("tp_assets/dealer.png", tr("Dealer"), "tp-dealer-bust");
  const potPill = el("div", "tp-pot-pill");
  const potText = el("b", "", "₹ 0");
  potPill.append(imgNode("tp_assets/coin_gold.png", "₹", "tp-coin-ico"), potText);
  dealerZone.append(dealerAv, potPill);

  const winStage = el("div", "tp-win-stage");
  winStage.hidden = true;
  const nextPill = el("div", "tp-next-pill");
  nextPill.hidden = true;

  let claimedBonus = false;
  const claimCornerBtn = button("", () => {
    if (claimedBonus) return;
    claimedBonus = true;
    claimCornerBtn.disabled = true;
    claimCornerBtn.style.opacity = "0.58";
    addCash(500);
    playTpSfx("chip_collect", 0.95);
    refreshTableUi();
    setTickerHtml(meEls.nm.textContent, tr("claimed"), "500", tr("bonus"));
  });
  claimCornerBtn.className = "tp-claim-corner";
  claimCornerBtn.setAttribute("aria-label", tr("Claim ₹500"));
  claimCornerBtn.append(imgNode("tp_assets/btn_claim.png", tr("Claim ₹500")));

  const addCashCornerBtn = button(tr("ADD CASH"), () => {
    openAddCashScreen(500, () => openTeenPattiTable({ mode, boot, minBuyin, isPractice }));
  });
  addCashCornerBtn.className = "tp-addcash-corner";
  addCashCornerBtn.setAttribute("aria-label", tr("Add Cash"));

  const bannerNote = el("div", "tp-start-note");
  bannerNote.hidden = true;

  const seatOriginPct = [
    { x: 20, y: 20 },
    { x: 14, y: 52 },
    { x: 50, y: 80 },
    { x: 86, y: 52 },
    { x: 80, y: 20 }
  ];
  function boxCenterRel(elm, refEl, fallbackX = 0.5, fallbackY = 0.5) {
    const rr = refEl?.getBoundingClientRect ? refEl.getBoundingClientRect() : null;
    const er = elm?.getBoundingClientRect ? elm.getBoundingClientRect() : null;
    if (rr?.width && er?.width) {
      return { x: er.left + er.width / 2 - rr.left, y: er.top + er.height / 2 - rr.top, w: rr.width, h: rr.height };
    }
    const w = refEl?.clientWidth || 720;
    const h = refEl?.clientHeight || 340;
    return { x: fallbackX * w, y: fallbackY * h, w, h };
  }
  function flyTpChip(seatIdx, amt, toSeat = false, delayMs = 0, countOverride = 0) {
    const o = seatOriginPct[seatIdx] || seatOriginPct[2];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return false;
    void felt.offsetWidth;
    const potPt = boxCenterRel(potPill, felt, 0.5, 0.25);
    const chipSrc = seatIdx === 2
      ? (meEls.chipTag && !meEls.chipTag.hidden ? meEls.chipTag : meEls.plate)
      : (seatEls[seatIdx]?.betPill && !seatEls[seatIdx].betPill.hidden ? seatEls[seatIdx].betPill : seatEls[seatIdx]?.box);
    if (!toSeat && chipSrc && chipSrc.classList?.contains("tp-bet-chip")) {
      chipSrc.classList.remove("is-pop");
      void chipSrc.offsetWidth;
      chipSrc.classList.add("is-pop");
      after(() => chipSrc.classList.remove("is-pop"), 220);
    }
    const seatPt = boxCenterRel(chipSrc, felt, o.x / 100, o.y / 100);
    const sx0 = toSeat ? potPt.x : seatPt.x;
    const sy0 = toSeat ? potPt.y : seatPt.y;
    const ex0 = toSeat ? seatPt.x : potPt.x;
    const ey0 = toSeat ? seatPt.y : potPt.y;
    if (!toSeat) {
      const burst = el("div", "tp-chip-burst");
      felt.append(burst);
      const bAnim = burst.animate(
        [
          { transform: `translate3d(${sx0.toFixed(1)}px,${sy0.toFixed(1)}px,0) scale(.45)`, opacity: 0.9 },
          { transform: `translate3d(${sx0.toFixed(1)}px,${sy0.toFixed(1)}px,0) scale(1.65)`, opacity: 0 }
        ],
        { duration: 300, delay: delayMs, easing: "ease-out", fill: "backwards" }
      );
      bAnim.onfinish = () => burst.remove();
    }
    const count = toSeat ? 8 : (countOverride || 3);
    const steps = 12;
    const arcOffsets = [0, 14, -10];
    const chipPalette = ["tp_assets/chip_gold.png", "tp_assets/chip_red.png", "tp_assets/chip_blue.png", "tp_assets/chip_green.png"];
    for (let k = 0; k < count; k++) {
      const coinOnly = toSeat || k > 0;
      const anchor = el("div", "tp-fly-anchor");
      const wrap = el("div", coinOnly ? "tp-fly-chip-wrap is-coin-only" : "tp-fly-chip-wrap");
      const flyImgSrc = (!toSeat && k === 0)
        ? "tp_assets/coin_gold.png"
        : (toSeat ? (k % 3 === 0 ? "tp_assets/coin_gold.png" : chipPalette[(seatIdx + k) % chipPalette.length]) : chipPalette[(seatIdx + k) % chipPalette.length]);
      const coinImg = imgNode(flyImgSrc, "₹", "tp-fly-coin");
      coinImg.width = 26;
      coinImg.height = 26;
      wrap.append(coinImg);
      if (!coinOnly && amt > 0) wrap.append(el("span", "tp-fly-amt", `₹${fmtRs(amt)}`));
      anchor.append(wrap);
      felt.append(anchor);
      const sx = sx0 + (toSeat ? (k - 3.5) * 4 : (k - 1) * 4);
      const sy = sy0 + (toSeat ? 0 : (k % 2) * 3);
      const ex = ex0 + (toSeat ? (k - 3.5) * 5 : 0);
      const ey = ey0;
      const baseLift = Math.max(28, Math.hypot(ex - sx, ey - sy) * 0.24);
      const lift = baseLift + (toSeat ? (k % 3) * 12 : arcOffsets[k % 3]);
      const cx = (sx + ex) * 0.5 + (toSeat ? (k - 3.5) * 6 : (k - 1) * 9);
      const cy = Math.min(sy, ey) - lift;
      const frames = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const p = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const omp = 1 - p;
        const bx = omp * omp * sx + 2 * omp * p * cx + p * p * ex;
        const by = omp * omp * sy + 2 * omp * p * cy + p * p * ey;
        const pulse = Math.sin(t * Math.PI * 2) * 0.08;
        const baseScale = t < 0.14 ? 0.72 + (t / 0.14) * 0.44 : (t < 0.65 ? 1.16 : 1.16 - (t - 0.65) * 0.85);
        const sc = Math.max(0.65, baseScale + (coinOnly ? pulse : 0));
        const op = t < 0.07 ? 0.45 + (t / 0.07) * 0.55 : (t > 0.87 ? Math.max(0, (1 - t) / 0.13) : 1);
        frames.push({
          transform: `translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,0) scale(${sc.toFixed(3)})`,
          opacity: op
        });
      }
      const anim = anchor.animate(frames, {
        duration: toSeat ? 820 : 740,
        delay: delayMs + (toSeat ? k * 48 : k * 60),
        easing: "linear",
        fill: "backwards"
      });
      anim.onfinish = () => anchor.remove();
    }
    return true;
  }
  function tossBetChip(seatIdx, amt, delayMs = 0, trailCount = 3) {
    const seq = handEpoch;
    const launched = flyTpChip(seatIdx, amt, false, delayMs, trailCount);
    if (!launched) {
      shownPot = pot;
      potText.textContent = `₹ ${fmtRs(shownPot)}`;
      return;
    }
    after(() => {
      if (seq !== handEpoch) return;
      shownPot = Math.min(pot, Math.round((shownPot + amt) * 100) / 100);
      potText.textContent = `₹ ${fmtRs(shownPot)}`;
      potPill.classList.remove("is-bump");
      potPill.classList.add("is-bump");
      const ripple = el("div", "tp-pot-ripple");
      potPill.append(ripple);
      after(() => ripple.remove(), 430);
      after(() => potPill.classList.remove("is-bump"), 250);
    }, delayMs + 590);
  }

  const seatEls = [];
  const seatTimerEls = [];
  const meEls = {};
  const seatPosClasses = ["tp-seat-tl", "tp-seat-bl", "tp-seat-me", "tp-seat-br", "tp-seat-tr"];
  const myCardEls = [];
  const attachTurnRing = avRing => {
    const ring = el("div", "tp-turn-ring");
    const sec = el("span", "tp-turn-sec");
    sec.hidden = true;
    avRing.append(ring, sec);
    return { ring, sec };
  };
  const seeBtn = button(tr("See"), () => {
    if (!activeHand || userSeen || mode === "Pot Blind" || seats[2].packed) return;
    userSeen = true;
    seats[2].seen = true;
    seeBtn.hidden = true;
    revealMyCards();
    refreshTableUi();
    updateControls();
  });
  seeBtn.className = "tp-see-btn";

  for (let i = 0; i < 5; i++) {
    const box = el("div", `tp-seat ${seatPosClasses[i]}`);
    if (i === 2) {
      const chipTag = el("div", "tp-bet-chip");
      chipTag.hidden = true;
      const cardFan = el("div", "tp-my-cards");
      for (let c = 0; c < 3; c++) {
        const slot = el("div", "tp-card-slot");
        const im = imgNode(tpCardBackImg, tr("Hidden card"), "tp-card-img");
        slot.append(im);
        myCardEls.push(im);
        cardFan.append(slot);
      }
      const rankPill = el("div", "tp-rank-pill");
      rankPill.hidden = true;
      cardFan.append(seeBtn, rankPill);

      const plate = el("div", "tp-me-plate");
      const avRing = el("div", "tp-av-ring");
      if (profile?.photo) {
        const av = el("span", "avatar-sprite tp-av-custom");
        applyAvatar(av);
        avRing.append(av);
      } else {
        avRing.append(imgNode("tp_assets/av_self.png", profile?.name || "player_Ep3KB", "tp-av-img"));
      }
      const dTag = imgNode("tp_assets/dealer_badge.png", "D", "tp-d-chip");
      dTag.hidden = true;
      const winnerBanner = imgNode("tp_assets/winner_banner.png", tr("WINNER"), "tp-winner-banner");
      winnerBanner.hidden = true;
      avRing.append(dTag, winnerBanner);
      seatTimerEls[i] = attachTurnRing(avRing);

      const info = el("div", "tp-me-info");
      const cashRow = el("div", "tp-me-cash-row");
      const bal = el("strong", "tp-me-cash", fmtRs(getCash()));
      cashRow.append(imgNode("tp_assets/coin_gold.png", "₹", "tp-mini-coin-img"), bal);
      const displayName = !profile?.name || ["Player Codex", "Local Guest", "Mobile Player"].includes(profile.name)
        ? "player_Ep3KB" : profile.name;
      const nm = el("small", "", displayName);
      info.append(cashRow, nm);
      plate.append(avRing, info);

      box.append(chipTag, cardFan, plate);
      meEls.box = box;
      meEls.plate = plate;
      meEls.cardFan = cardFan;
      meEls.rankPill = rankPill;
      meEls.chipTag = chipTag;
      meEls.bal = bal;
      meEls.nm = nm;
      meEls.dTag = dTag;
      meEls.winnerBanner = winnerBanner;
    } else {
      const avCol = el("div", "tp-av-col");
      const avRing = el("div", "tp-av-ring");
      const avImg = imgNode("tp_assets/av_unknown.png", "", "tp-av-img");
      const avPacked = el("div", "tp-av-packed");
      avPacked.hidden = true;
      avPacked.append(el("span", "", tr("Packed")));
      const dTag = imgNode("tp_assets/dealer_badge.png", "D", "tp-d-chip");
      dTag.hidden = true;
      const winnerBanner = imgNode("tp_assets/winner_banner.png", tr("WINNER"), "tp-winner-banner");
      winnerBanner.hidden = true;
      avRing.append(avImg, avPacked, dTag, winnerBanner);
      seatTimerEls[i] = attachTurnRing(avRing);
      const nameEl = el("div", "tp-opp-name");
      avCol.append(avRing, nameEl);

      const metaCol = el("div", "tp-opp-meta");
      const actionTxt = el("div", "tp-opp-act");
      actionTxt.hidden = true;
      const cardsWrap = el("div", "tp-opp-cards-wrap");
      const cardsMini = el("div", "tp-opp-cards");
      const miniImgs = [0, 1, 2].map(() => {
        const im = imgNode(tpCardBackImg, tr("Hidden card"));
        cardsMini.append(im);
        return im;
      });
      const statusPill = el("div", "tp-opp-status");
      statusPill.hidden = true;
      cardsWrap.append(cardsMini, statusPill);
      const betPill = el("div", "tp-bet-chip");
      betPill.hidden = true;
      metaCol.append(actionTxt, cardsWrap, betPill);

      box.append(avCol, metaCol);
      seatEls[i] = { box, avImg, avPacked, nameEl, statusPill, actionTxt, betPill, cardsMini, miniImgs, dTag, winnerBanner };
      felt.append(box);
    }
  }

  function showChatBubble(msg) {
    const existing = meEls.box.querySelector(".tp-chat-bubble");
    if (existing) existing.remove();
    const b = el("div", "tp-chat-bubble", msg);
    meEls.box.append(b);
    after(() => b.remove(), 2200);
  }

  // Bottom dock (Pack + Side Show | Self Seat | Chaal buttons)
  const ctrlBar = el("div", "tp-bottom-dock");
  const ctrlLeft = el("div", "tp-ctrl-left");
  const ctrlRight = el("div", "tp-ctrl-right");
  const packBtn = button(tr("Pack"), () => playerAction("pack"));
  packBtn.className = "tp-btn-pack";
  const showBtn = button(tr("Side Show"), () => playerAction("show"));
  showBtn.className = "tp-btn-show";
  const chaalBtn = button("", () => playerAction("chaal", 1));
  chaalBtn.className = "tp-btn-chaal";
  const chaal2Btn = button("", () => playerAction("chaal", 2));
  chaal2Btn.className = "tp-btn-chaal";
  ctrlLeft.append(packBtn, showBtn);
  ctrlRight.append(chaalBtn, chaal2Btn);
  ctrlBar.append(ctrlLeft, meEls.box, ctrlRight);

  // Slide drawer menu
  const sideMenu = el("div", "tp-side-menu");
  sideMenu.hidden = true;
  sideMenu.append(
    button(`≡ ${tr("Menu")}`, () => { sideMenu.hidden = true; }),
    button(`ⓘ ${tr("How to play")}`, () => {
      sideMenu.hidden = true;
      showSimplePopup(tr("How to play"), `${tr("Trail > Pure Seq > Sequence > Color > Pair > High card.")} ${tr("Blind bets cost half of Seen bets.")}`);
    }),
    button(`⚙ ${tr("Settings")}`, () => {
      sideMenu.hidden = true;
      openTpSettings();
    }),
    button(`⇄ ${tr("Switch table")}`, () => {
      sideMenu.hidden = true;
      clearAllTimers();
      initSeats(true);
      startHand();
    }),
    button(`↪ ${tr("Exit to lobby")}`, () => {
      sideMenu.hidden = true;
      requestExit(() => openTeenPattiLobby(isPractice ? "Practice" : mode));
    })
  );
  function openTableDrawer() {
    sideMenu.hidden = !sideMenu.hidden;
  }

  function showSimplePopup(title, bodyTxt) {
    const p = el("dialog", "tp-notice-modal");
    p.append(
      el("h2", "", title),
      el("p", "", bodyTxt),
      (() => {
        const r = el("div", "tp-notice-btns");
        const ok = button(tr("Close"), () => p.close());
        ok.className = "tp-btn-agree";
        r.append(ok);
        return r;
      })()
    );
    hubScreen.append(p);
    p.addEventListener("close", () => p.remove(), { once: true });
    p.showModal();
  }

  function openTpSettings() {
    const p = el("dialog", "ra-popup ra-settings-popup");
    const h = el("div", "ra-trend-head");
    const cx = button("✕", () => p.close());
    cx.className = "ra-trend-close";
    h.append(el("h2", "", tr("Settings")), cx);
    const wrap = el("div", "ra-settings-body");
    for (const [lbl, ico, isOn, setFn] of [
      ["Sound", "🔊", () => soundVolume > 0, on => { soundVolume = on ? 45 : 0; store("codexmaster-sound", soundVolume); }],
      ["Music", "♫", () => musicVolume > 0, on => { musicVolume = on ? 60 : 0; store("codexmaster-music", musicVolume); syncMusic(); }]
    ]) {
      const row = el("div", "ra-set-row");
      row.append(el("strong", "", `${ico} ${tr(lbl)}`));
      const grp = el("div", "ra-set-btns");
      const bOn = button(tr("On"), () => { setFn(true); bOn.classList.add("active"); bOff.classList.remove("active"); });
      const bOff = button(tr("Off"), () => { setFn(false); bOff.classList.add("active"); bOn.classList.remove("active"); });
      bOn.classList.toggle("active", isOn());
      bOff.classList.toggle("active", !isOn());
      grp.append(bOn, bOff);
      row.append(grp);
      wrap.append(row);
    }
    const extraBtns = el("div", "tp-notice-btns");
    const sw = button(tr("Switch table"), () => {
      p.close();
      clearAllTimers();
      initSeats(true);
      startHand();
    });
    sw.className = "tp-btn-agree";
    const ex = button(tr("Exit to lobby"), () => {
      p.close();
      requestExit(() => openTeenPattiLobby(isPractice ? "Practice" : mode));
    });
    ex.className = "tp-btn-refuse";
    extraBtns.append(sw, ex);
    p.append(h, wrap, extraBtns);
    hubScreen.append(p);
    p.addEventListener("close", () => p.remove(), { once: true });
    p.showModal();
  }

  function requestExit(onConfirm) {
    if (!activeHand || myRoundSpent <= 0 || seats[2]?.packed || isPractice) {
      onConfirm();
      return;
    }
    const p = el("dialog", "tp-notice-modal");
    p.append(
      el("h2", "", tr("Notice")),
      el("p", "", tr("You will lost ₹{0}. Are you sure you want to leave the table?", fmtRs(myRoundSpent))),
      (() => {
        const row = el("div", "tp-notice-btns");
        const ref = button(tr("Refuse"), () => p.close());
        ref.className = "tp-btn-refuse";
        const agr = button(tr("Agree"), () => { p.close(); onConfirm(); });
        agr.className = "tp-btn-agree";
        row.append(ref, agr);
        return row;
      })()
    );
    hubScreen.append(p);
    p.addEventListener("close", () => p.remove(), { once: true });
    p.showModal();
  }

  const vsOverlay = el("div", "tp-vs-overlay");
  vsOverlay.hidden = true;
  const rewardOverlay = el("div", "tp-reward-overlay");
  rewardOverlay.hidden = true;

  felt.append(dealerArch, feltBoard, dealerZone, winStage, ctrlBar, nextPill, bannerNote, vsOverlay, rewardOverlay);
  feltStage.append(felt);
  frame.append(topHud, feltStage, claimCornerBtn, addCashCornerBtn, sideMenu, chatPop);
  hubScreen.replaceChildren(frame);
  hubScreen.hidden = false;
  syncMusic();

  function initSeats(randomize = false) {
    const oppOrder = randomize ? shuffle([...oppRoster]).slice(0, 4) : oppRoster.slice(0, 4);
    seats = [0, 1, 2, 3, 4].map(idx => {
      if (idx === 2) {
        return { idx, name: meEls.nm.textContent, isMe: true, cards: [], seen: false, packed: false, betShown: 0 };
      }
      const oIdx = idx > 2 ? idx - 1 : idx;
      const pick = oppOrder[oIdx];
      return { idx, name: pick.name, av: pick.av, isMe: false, cards: [], seen: false, packed: false, betShown: 0 };
    });
    seats.forEach((s, i) => {
      if (s.isMe) return;
      seatEls[i].avImg.src = s.av;
      seatEls[i].avImg.alt = s.name;
      seatEls[i].nameEl.textContent = s.name;
    });
  }

  function revealMyCards(playFlipSound = true) {
    if (!seats[2]?.cards?.length) return;
    if (playFlipSound) playTpSfx("card_flip", 0.9, 60);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    seats[2].cards.forEach((c, idx) => {
      const im = myCardEls[idx];
      im.getAnimations?.().forEach(a => a.cancel());
      if (!reduced) {
        after(() => {
          const half = im.animate(
            [{ transform: "rotateY(0deg) scale(1)" }, { transform: "rotateY(88deg) scale(1.06)" }],
            { duration: 115, easing: "ease-in" }
          );
          half.onfinish = () => {
            im.src = tpCardFacePath(c.r, c.s);
            im.alt = `${rankNames[c.r]} of ${suitNames[c.s]}`;
            im.animate(
              [{ transform: "rotateY(-88deg) scale(1.06)" }, { transform: "rotateY(0deg) scale(1)" }],
              { duration: 155, easing: "cubic-bezier(.22,1,.36,1)" }
            );
          };
        }, idx * 55);
      } else {
        im.src = tpCardFacePath(c.r, c.s);
        im.alt = `${rankNames[c.r]} of ${suitNames[c.s]}`;
      }
    });
    const res = evalTpHand(seats[2].cards);
    meEls.rankPill.classList.remove("is-packed");
    meEls.rankPill.textContent = tr(res.label);
    meEls.rankPill.hidden = false;
  }

  function animateDeal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void felt.offsetWidth;
    for (let c = 0; c < 3; c++) {
      after(() => playTpSfx("card_deal", 0.72, 25), 320 + c * 220);
    }
    const dPt = boxCenterRel(dealerAv, felt, 0.5, 0.12);
    const oppEndDeg = [-12, 0, 12];
    const oppEndY = [2, 0, 2];
    const steps = 8;
    for (let c = 0; c < 3; c++) {
      for (let step = 0; step < 5; step++) {
        const sIdx = (dealerIdx + 1 + step) % 5;
        const o = seatOriginPct[sIdx] || seatOriginPct[2];
        const im = sIdx === 2 ? myCardEls[c] : seatEls[sIdx]?.miniImgs?.[c];
        if (!im) continue;
        im.getAnimations?.().forEach(a => a.cancel());
        const cPt = boxCenterRel(im, felt, o.x / 100, o.y / 100);
        const sx = dPt.x - cPt.x;
        const sy = dPt.y - cPt.y;
        const ex = 0;
        const ey = sIdx === 2 ? 0 : oppEndY[c];
        const cx = sx * 0.45;
        const cy = Math.min(sy, ey) - 26;
        const endDeg = sIdx === 2 ? 0 : oppEndDeg[c];
        const startDeg = sx >= 0 ? 28 : -28;
        const frames = [];
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const p = 1 - Math.pow(1 - t, 3);
          const omp = 1 - p;
          const bx = omp * omp * sx + 2 * omp * p * cx + p * p * ex;
          const by = omp * omp * sy + 2 * omp * p * cy + p * p * ey;
          const sc = 0.36 + 0.64 * p;
          const deg = startDeg + (endDeg - startDeg) * p;
          const op = t < 0.08 ? 0.35 + (t / 0.08) * 0.65 : 1;
          frames.push({
            transform: `translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,0) rotate(${deg.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
            opacity: op
          });
        }
        im.animate(frames, {
          duration: 460,
          delay: 320 + (c * 5 + step) * 44,
          easing: "linear",
          fill: "backwards"
        });
      }
    }
  }

  function setChipPill(elPill, amt) {
    if (amt <= 0) {
      elPill.hidden = true;
      return;
    }
    elPill.hidden = false;
    elPill.replaceChildren(imgNode("tp_assets/coin_gold.png", "₹", "tp-mini-coin-img"), el("span", "", `₹ ${fmtRs(amt)}`));
  }

  function refreshTableUi() {
    potText.textContent = `₹ ${fmtRs(shownPot)}`;
    meEls.bal.textContent = fmtRs(getCash());
    seats.forEach((s, i) => {
      const activeTurn = activeHand && turnIdx === i && !s.packed;
      const isWin = winnerSeatIdx === i;
      if (s.isMe) {
        meEls.box.classList.toggle("is-turn", activeTurn);
        meEls.box.classList.toggle("is-seen", Boolean(s.seen));
        meEls.box.classList.toggle("is-packed", s.packed);
        meEls.box.classList.toggle("is-winner", isWin);
        meEls.dTag.hidden = dealerIdx !== 2;
        meEls.winnerBanner.hidden = !isWin;
        setChipPill(meEls.chipTag, s.betShown);
        if (s.packed) {
          meEls.rankPill.classList.add("is-packed");
          meEls.rankPill.textContent = s.timedOut ? tr("Time Out") : tr("Packed");
          meEls.rankPill.hidden = false;
        }
      } else {
        const ui = seatEls[i];
        ui.box.classList.toggle("is-turn", activeTurn);
        ui.box.classList.toggle("is-packed", s.packed);
        ui.box.classList.toggle("is-winner", isWin);
        ui.winnerBanner.hidden = !isWin;
        ui.avPacked.hidden = !s.packed;
        ui.dTag.hidden = dealerIdx !== i;
        if (s.packed) {
          ui.statusPill.hidden = false;
          ui.statusPill.className = "tp-opp-status is-pack";
          ui.statusPill.textContent = s.timedOut ? tr("Time Out") : tr("Packed");
        } else if (s.seen) {
          ui.statusPill.hidden = false;
          ui.statusPill.className = "tp-opp-status is-seen";
          ui.statusPill.textContent = tr("SEEN");
        } else {
          ui.statusPill.hidden = true;
        }
        setChipPill(ui.betPill, s.betShown);
      }
    });
  }

  function myBetUnit(mult = 1) {
    const raw = userSeen ? roundUnit : Math.max(boot, Math.round((roundUnit / 2) * 100) / 100);
    return Math.round(raw * mult * 100) / 100;
  }

  function activeSeats() {
    return seats.filter(s => !s.packed);
  }

  function nextActiveIndex(fromIdx) {
    for (let step = 1; step <= 5; step++) {
      const idx = (fromIdx + step) % 5;
      if (!seats[idx].packed) return idx;
    }
    return fromIdx;
  }

  function prevActiveIndex(fromIdx) {
    for (let step = 1; step <= 5; step++) {
      const idx = (fromIdx - step + 5) % 5;
      if (!seats[idx].packed && idx !== fromIdx) return idx;
    }
    return fromIdx;
  }

  function setTwoLineBtn(btn, topTxt, amtTxt) {
    btn.replaceChildren(document.createTextNode(topTxt), el("small", "", amtTxt));
  }

  function updateControls() {
    const myTurn = activeHand && turnIdx === 2 && !seats[2].packed;
    const remCount = activeSeats().length;
    const prevIdx = prevActiveIndex(2);
    const canSideShow = remCount > 2 && userSeen && prevIdx !== 2 && seats[prevIdx]?.seen && mode !== "Pot Blind";
    const b1 = myBetUnit(1);
    const b2 = myBetUnit(2);
    packBtn.disabled = !myTurn;
    chaalBtn.disabled = !myTurn;
    chaal2Btn.disabled = !myTurn;
    showBtn.disabled = !myTurn || (remCount > 2 && !canSideShow);
    if (remCount <= 2) {
      setTwoLineBtn(showBtn, tr("Show"), fmtRs(b1));
    } else {
      showBtn.textContent = tr("Side Show");
    }
    setTwoLineBtn(chaalBtn, userSeen ? tr("Chaal") : tr("Blind"), fmtRs(b1));
    setTwoLineBtn(chaal2Btn, userSeen ? tr("Chaal") : tr("Blind"), fmtRs(b2));
    chaalBtn.classList.toggle("is-blind", !userSeen);
    chaal2Btn.classList.toggle("is-blind", !userSeen);
    seeBtn.hidden = !activeHand || userSeen || seats[2].packed || mode === "Pot Blind";
  }

  const TURN_TIMEOUT_MS = 15000;
  function startTurnTimer(idx, ms = TURN_TIMEOUT_MS) {
    stopTurnTimer();
    if (!activeHand || seats[idx]?.packed) return;
    const tUi = seatTimerEls[idx];
    if (!tUi) return;
    const seq = handEpoch;
    const startedAt = Date.now();
    let lastBeepSec = 6;
    if (idx === 2) playTpSfx("turn_start", 0.85, 80);
    const syncRing = () => {
      if (!alive || !activeHand || seq !== handEpoch || turnIdx !== idx) {
        stopTurnTimer();
        return;
      }
      const remMs = Math.max(0, ms - (Date.now() - startedAt));
      const pct = (remMs / ms) * 100;
      const secs = Math.max(0, Math.ceil(remMs / 1000));
      const warn = pct <= 40 && pct > 22;
      const danger = pct <= 22;
      tUi.ring.style.setProperty("--tp-p", pct.toFixed(1));
      tUi.ring.classList.toggle("is-warn", warn);
      tUi.ring.classList.toggle("is-danger", danger);
      tUi.sec.classList.toggle("is-warn", warn);
      tUi.sec.classList.toggle("is-danger", danger);
      tUi.sec.textContent = String(secs);
      tUi.sec.hidden = false;
      if (idx === 2 && secs >= 1 && secs < lastBeepSec) {
        if (secs <= 3) {
          lastBeepSec = secs;
          playTpSfx("timer_warning", 0.85, 250);
        } else if (secs <= 5) {
          lastBeepSec = secs;
          playTpSfx("timer_tick", 0.65, 250);
        }
      }
      if (remMs <= 0) {
        stopTurnTimer();
        playTpSfx("pack_fold", 0.78, 80);
        seats[idx].packed = true;
        seats[idx].timedOut = true;
        if (idx === 2) {
          seeBtn.hidden = true;
          updateControls();
        } else if (seatEls[idx]) {
          seatEls[idx].actionTxt.textContent = tr("Time Out");
          seatEls[idx].actionTxt.hidden = false;
        }
        advanceTurn();
      }
    };
    syncRing();
    turnInterval = setInterval(syncRing, 100);
  }

  function scheduleCurrentTurn() {
    if (!activeHand || seats[turnIdx]?.packed) return;
    startTurnTimer(turnIdx, TURN_TIMEOUT_MS);
    if (turnIdx !== 2) {
      const thinkMs = 980 + Math.floor(Math.random() * 680);
      after(() => runOppTurn(turnIdx), thinkMs);
    }
  }

  function advanceTurn() {
    stopTurnTimer();
    refreshTableUi();
    updateControls();
    const aliveList = activeSeats();
    if (aliveList.length <= 1) {
      finishHand(aliveList[0]?.idx ?? 2, false);
      return;
    }
    if (pot >= boot * 24) {
      finishHand(null, true);
      return;
    }
    turnIdx = nextActiveIndex(turnIdx);
    refreshTableUi();
    updateControls();
    scheduleCurrentTurn();
  }

  function runOppTurn(idx) {
    if (!activeHand || turnIdx !== idx) return;
    stopTurnTimer();
    const s = seats[idx];
    const hand = evalTpHand(s.cards);
    const ui = seatEls[idx];
    if (!s.seen && mode !== "Pot Blind" && Math.random() < 0.45) {
      s.seen = true;
    }
    const rem = activeSeats().length;
    const stake = Math.round((s.seen ? roundUnit : Math.max(boot, roundUnit / 2)) * 100) / 100;
    if (rem === 2 && Math.random() < 0.32 && pot >= boot * 5) {
      pot = Math.round((pot + stake) * 100) / 100;
      s.betShown = stake;
      tossBetChip(idx, stake);
      playTpSfx("chip_place", 0.78, 70);
      ui.actionTxt.textContent = tr("Show");
      ui.actionTxt.hidden = false;
      finishHand(null, true);
      return;
    }
    const packChance = hand.cat <= 1 ? (pot > boot * 7 ? 0.42 : 0.18) : 0.05;
    if (rem > 2 && Math.random() < packChance) {
      playTpSfx("pack_fold", 0.62, 80);
      s.packed = true;
      s.timedOut = false;
      ui.actionTxt.hidden = true;
      advanceTurn();
      return;
    }
    const doubleUp = hand.cat >= 2 && Math.random() < 0.28;
    if (doubleUp) roundUnit = Math.min(boot * 8, Math.round(roundUnit * 2 * 100) / 100);
    const pay = Math.round((s.seen ? roundUnit : Math.max(boot, roundUnit / 2)) * 100) / 100;
    pot = Math.round((pot + pay) * 100) / 100;
    s.betShown = pay;
    tossBetChip(idx, pay);
    playTpSfx("chip_place", 0.78, 70);
    ui.actionTxt.textContent = `${s.seen ? tr("Chaal") : tr("Blind")}`;
    ui.actionTxt.hidden = false;
    advanceTurn();
  }

  function showComparisonOverlay(sA, sB, aWins, titleLabel = "VS", onDone = null, winAmt = 0) {
    const evA = evalTpHand(sA.cards);
    const evB = evalTpHand(sB.cards);
    vsOverlay.replaceChildren();
    let settled = false;
    const finishOverlay = () => {
      if (settled) return;
      settled = true;
      vsOverlay.hidden = true;
      playTpSfx("popup_close", 0.72, 60);
      if (onDone) onDone();
    };
    playTpSfx("popup_open", 0.85, 60);
    if (titleLabel === "VS") playTpSfx("showdown", 0.95, 80);

    const panel = el("div", "tp-vs-panel");
    const ribbon = el("div", "tp-vs-ribbon");
    const titlePill = el("div", "tp-vs-title-pill");
    const titleTxt = titleLabel === "VS" ? tr("SHOWDOWN RESULT") : String(titleLabel).toUpperCase();
    titlePill.append(
      imgNode(tpLaurelSvg, "", "tp-vs-laurel"),
      el("span", "", titleTxt),
      imgNode(tpLaurelSvg, "", "tp-vs-laurel is-right")
    );
    ribbon.append(imgNode(tpCrownSpadeSvg, "", "tp-vs-crown-top"), titlePill);

    const closeBtn = button("✕", finishOverlay);
    closeBtn.className = "tp-vs-close";
    closeBtn.setAttribute("aria-label", tr("Close"));

    const cardSide = (s, ev, isWin) => {
      const d = el("div", "tp-vs-side");
      const playerRow = el("div", "tp-vs-player");
      const avWrap = el("div", "tp-vs-av-wrap");
      const avRing = el("div", "tp-vs-av-ring");
      if (s.isMe) {
        if (profile?.photo) {
          const av = el("span", "avatar-sprite tp-av-custom");
          applyAvatar(av);
          avRing.append(av);
        } else {
          avRing.append(imgNode("tp_assets/av_self.png", tr("You")));
        }
      } else {
        avRing.append(imgNode(s.av || "tp_assets/av_unknown.png", s.name));
      }
      if (isWin) avWrap.append(imgNode(tpMiniCrownSvg, "", "tp-vs-win-crown"));
      avWrap.append(avRing);
      const namePill = el("div", "tp-vs-name-pill", s.isMe ? tr("You") : s.name);
      playerRow.append(avWrap, namePill);

      const row = el("div", "tp-vs-cards");
      s.cards.forEach(c => {
        row.append(imgNode(tpCardFacePath(c.r, c.s), `${rankNames[c.r]} of ${suitNames[c.s]}`));
      });

      const badge = el("div", `tp-vs-badge ${isWin ? "is-win" : "is-lose"}`);
      if (isWin) {
        const winTxt = titleLabel === "VS" && winAmt > 0 ? `${tr("WIN")} +₹${fmtRs(winAmt)}` : tr("WIN");
        badge.append(
          imgNode(tpLaurelSvg, "", "tp-vs-laurel"),
          el("span", "", winTxt),
          imgNode(tpLaurelSvg, "", "tp-vs-laurel is-right")
        );
      } else {
        badge.append(el("span", "", tr("LOSE")));
      }
      d.append(playerRow, row, el("span", "tp-vs-cat", tr(ev.label)), badge);
      return d;
    };

    const vsCenter = el("div", "tp-vs-center");
    vsCenter.append(el("strong", "tp-vs-bolt", "VS"));
    const grid = el("div", "tp-vs-grid");
    grid.append(cardSide(sA, evA, aWins), vsCenter, cardSide(sB, evB, !aWins));
    panel.append(ribbon, closeBtn, grid);
    vsOverlay.append(panel);
    vsOverlay.hidden = false;
    after(finishOverlay, 2300);
  }

  function playerAction(type, mult = 1) {
    if (!activeHand || turnIdx !== 2 || seats[2].packed) return;
    stopTurnTimer();
    if (type === "pack") {
      playTpSfx("pack_fold", 0.9, 60);
      seats[2].packed = true;
      seats[2].timedOut = false;
      seeBtn.hidden = true;
      advanceTurn();
      return;
    }
    const remCount = activeSeats().length;
    const isSideShow = type === "show" && remCount > 2;
    const cost = myBetUnit(type === "show" ? 1 : mult);
    if (!isPractice && getCash() < cost) {
      openAddCashScreen(Math.ceil(cost), () => openTeenPattiTable({ mode, boot, minBuyin, isPractice }));
      return;
    }
    addCash(-cost);
    myRoundSpent = Math.round((myRoundSpent + cost) * 100) / 100;
    pot = Math.round((pot + cost) * 100) / 100;
    seats[2].betShown = cost;
    seats[2].timedOut = false;
    if (mult === 2) roundUnit = Math.min(boot * 8, Math.round(roundUnit * 2 * 100) / 100);
    tossBetChip(2, cost);
    playTpSfx("chip_place", 0.92, 40);

    if (isSideShow) {
      const prevIdx = prevActiveIndex(2);
      const target = seats[prevIdx];
      if (!target || !target.seen) {
        advanceTurn();
        return;
      }
      const cmp = compareHands(evalTpHand(seats[2].cards), evalTpHand(target.cards));
      const userWins = cmp > 0;
      activeHand = false;
      updateControls();
      showComparisonOverlay(seats[2], target, userWins, tr("Side Show"), () => {
        if (userWins) {
          target.packed = true;
          target.timedOut = false;
        } else {
          seats[2].packed = true;
          seats[2].timedOut = false;
          seeBtn.hidden = true;
        }
        activeHand = true;
        advanceTurn();
      });
      return;
    }

    if (type === "show") {
      finishHand(null, true);
    } else {
      advanceTurn();
    }
  }

  function finishHand(forcedWinnerIdx, isShowdown) {
    activeHand = false;
    stopTurnTimer();
    seeBtn.hidden = true;
    updateControls();

    const contenders = activeSeats();
    let winner = contenders[0] || seats[2];
    if (forcedWinnerIdx !== null && seats[forcedWinnerIdx]) {
      winner = seats[forcedWinnerIdx];
    } else {
      for (const s of contenders) {
        if (compareHands(evalTpHand(s.cards), evalTpHand(winner.cards)) > 0) winner = s;
      }
    }

    const wonAmount = pot;
    const announceWinner = () => {
      handEpoch++;
      winnerSeatIdx = winner.idx;
      flyTpChip(winner.idx, wonAmount, true);
      playTpSfx("chip_collect", 0.95, 60);
      if (winner.idx === 2) {
        addCash(wonAmount);
        playTpSfx("round_win", 0.96, 80);
        setTickerHtml(meEls.nm.textContent, tr("winning"), fmtRs(wonAmount), `in ${mode}`);
      } else {
        playTpSfx("round_lose", 0.88, 80);
        setTickerHtml(winner.name, tr("winning"), fmtRs(wonAmount), `in ${mode}`);
      }
      pot = 0;
      shownPot = 0;
      refreshTableUi();

      dealerZone.classList.add("is-hidden-win");
      ctrlBar.classList.add("is-winphase");
      const heroRow = el("div", "tp-win-hero-row");
      const avRing = el("div", "tp-win-av-ring");
      if (winner.isMe) {
        if (profile?.photo) {
          const av = el("span", "avatar-sprite tp-av-custom");
          applyAvatar(av);
          avRing.append(av);
        } else {
          avRing.append(imgNode("tp_assets/av_self.png", meEls.nm.textContent));
        }
      } else {
        avRing.append(imgNode(winner.av || "tp_assets/av_unknown.png", winner.name));
      }
      heroRow.append(
        el("div", "tp-win-halo"),
        imgNode(tpLaurelSvg, "", "tp-win-laurel-big"),
        avRing,
        imgNode(tpLaurelSvg, "", "tp-win-laurel-big is-right")
      );
      winStage.replaceChildren(
        el("div", "tp-win-headline", tr("WINNER")),
        heroRow,
        el("div", "tp-win-amt-pill", `+₹${fmtRs(wonAmount)}`)
      );
      winStage.hidden = false;

      const nextRing = el("span", "tp-next-ring");
      const nextSecBold = el("b", "", "3s...");
      const nextTxt = el("span", "tp-next-txt");
      nextTxt.append(document.createTextNode(`${tr("Next Round in")} `), nextSecBold);
      nextPill.replaceChildren(nextRing, nextTxt);
      nextPill.hidden = false;

      const winWaitMs = 2800;
      const winStartAt = Date.now();
      let playedNextChime = false;
      const tickNext = () => {
        if (!alive) return;
        const rem = Math.max(0, winWaitMs - (Date.now() - winStartAt));
        nextRing.style.setProperty("--tp-next-p", ((rem / winWaitMs) * 100).toFixed(1));
        nextSecBold.textContent = `${Math.max(1, Math.ceil(rem / 1000))}s...`;
        if (rem <= 320 && !playedNextChime) {
          playedNextChime = true;
          playTpSfx("next_round", 0.85, 80);
        }
      };
      tickNext();
      if (nextInterval) clearInterval(nextInterval);
      nextInterval = setInterval(tickNext, 80);
      after(() => {
        if (nextInterval) {
          clearInterval(nextInterval);
          nextInterval = null;
        }
        winStage.hidden = true;
        nextPill.hidden = true;
        dealerZone.classList.remove("is-hidden-win");
        ctrlBar.classList.remove("is-winphase");
        startHand();
      }, winWaitMs);
    };

    if (isShowdown) {
      const wasSeen = userSeen;
      if (!userSeen && !seats[2].packed) {
        userSeen = true;
        seats[2].seen = true;
      }
      revealMyCards(!wasSeen);
      const opp = contenders.find(s => !s.isMe) || seats.find(s => !s.isMe && s.cards.length);
      if (opp && !seats[2].packed) {
        showComparisonOverlay(seats[2], opp, winner.idx === 2, "VS", announceWinner, wonAmount);
        return;
      }
    }
    announceWinner();
  }

  function startHand() {
    clearAllTimers();
    handEpoch++;
    felt.querySelectorAll(".tp-fly-anchor, .tp-fly-chip-wrap, .tp-chip-burst, .tp-pot-ripple").forEach(el => el.remove());
    vsOverlay.hidden = true;
    rewardOverlay.hidden = true;
    bannerNote.hidden = true;
    winStage.hidden = true;
    nextPill.hidden = true;
    dealerZone.classList.remove("is-hidden-win");
    ctrlBar.classList.remove("is-winphase");
    winnerSeatIdx = -1;
    activeHand = true;
    userSeen = false;
    myRoundSpent = 0;
    roundUnit = boot;
    pot = 0;
    shownPot = 0;
    dealerIdx = (dealerIdx + 1) % 5;
    deck = [];
    for (let r = 0; r < 13; r++) for (let s = 0; s < 4; s++) deck.push({ r, s });
    deck = shuffle(deck);

    if (!isPractice && getCash() < boot) {
      addCash(Math.max(5, boot * 10));
    }

    seats.forEach((s, i) => {
      s.cards = deck.slice(i * 3, i * 3 + 3);
      s.seen = false;
      s.packed = false;
      s.timedOut = false;
      s.betShown = boot;
      pot = Math.round((pot + boot) * 100) / 100;
      if (s.isMe) {
        addCash(-boot);
        myRoundSpent = boot;
      } else {
        seatEls[i].actionTxt.hidden = true;
      }
    });
    myCardEls.forEach(im => {
      im.getAnimations?.().forEach(a => a.cancel());
      im.src = tpCardBackImg;
      im.alt = tr("Hidden card");
    });
    meEls.rankPill.hidden = true;
    meEls.rankPill.classList.remove("is-packed");
    seeBtn.hidden = mode === "Pot Blind";
    turnIdx = nextActiveIndex(dealerIdx);
    const firstSeq = handEpoch;
    const firstTurn = turnIdx;
    playTpSfx("chip_place", 0.85, 60);
    refreshTableUi();
    for (let step = 0; step < 5; step++) {
      tossBetChip((dealerIdx + 1 + step) % 5, boot, step * 70, 2);
    }
    animateDeal();
    updateControls();
    after(() => {
      if (activeHand && firstSeq === handEpoch && turnIdx === firstTurn && !turnInterval) {
        scheduleCurrentTurn();
      }
    }, 1250);
  }

  initSeats(false);
  startHand();
}

get("#add-points").onclick = () => openAddCashScreen(500);
get("#footer-add").onclick = () => openAddCashScreen(500);
get("#withdraw-points").onclick = () => openWithdrawScreen(null);
get("#bonus").onclick = openBonusModal;
get("#rail-daily").onclick = openDailyRewardsModal;
get("#rail-free").onclick = openFreeBonusModal;
get("#footer-free").onclick = openSpinWheelModal;
get("#footer-vip").onclick = openVipGiftModal;
get("#footer-service").onclick = openSupportModal;
get("#footer-email").onclick = openEmailModal;
get("#footer-activity").onclick = () => openActivityModal("vip");
get("#footer-challenge").onclick = openJackpot3Patti;
get("#rail-extra-cards").onclick = openJackpot3Patti;
get("#rail-extra-code").onclick = () => openActivityModal("promo");
get("#rail-more").onclick = () => {
  const show = get("#rail-extra-cards").hidden;
  get("#rail-extra-cards").hidden = !show;
  get("#rail-extra-code").hidden = !show;
};
get("#rail-cashback").onclick = openCashbackModal;
get("#footer-refer").onclick = () => openReferScreen("earn");
get("#rail-cards").onclick = () => {
  search.value = "";
  sortOrder = "featured";
  render();
  openGame(featured);
};

get("#more").onclick = () => drawer.showModal();
drawer.addEventListener("click", event => {
  if (event.target === drawer) {
    const rect = drawer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right) drawer.close();
  }
});

function selectLanguage(code) {
  language = code;
  try { localStorage.setItem("codexmaster-language", language); } catch {}
  translatePage();
  renderProfile();
  render();
  if (!accountScreen.hidden) renderAccountPicker();
}

for (const option of document.querySelectorAll("[data-language]")) {
  option.onclick = () => selectLanguage(option.dataset.language);
}

function drawerPage(title) {
  drawer.close();
  reset();
  get("#title").textContent = tr(title);
  dialog.showModal();
}

const appVersion = "3.24.0";

function guideFor(play) {
  if (play === memory) return ["Turn over two cards at a time. Remember their positions and match all pairs.", "◆  ♛  ♛  ◆"];
  if (play === slide) return ["Move a tile next to the gap. Put the numbers in order with the gap last.", "1  2  3   /   4  5  6   /   7  8  –"];
  if (play === timing) return ["Tap Hit when the moving marker enters the green zone. The required hits are shown in each challenge.", "│──── 🟩 ────│"];
  if (play === order) return ["Tap the lowest remaining item, then continue in ascending order. Ace counts as low.", "A  →  2  →  3  →  4"];
  if (play === lights) return ["Tap a light to toggle it and its edge neighbors. Turn all lights off to finish.", "○  ✦  ○   /   ✦  ✦  ✦   /   ○  ✦  ○"];
  if (play === minesPlay) return ["Open tiles to collect every glowing gem while avoiding hidden bombs.", "💎  💎  💣  💎"];
  return ["Compare the two visible cards. Pick the higher rank or Equal. Ace counts as low.", "🐉  J♠   <   K♥  🐅"];
}

get("#menu-help").onclick = () => {
  drawerPage("How to play");
  board.className = "guide-layout";
  const topics = node("nav", "");
  topics.className = "guide-topics";
  topics.setAttribute("aria-label", tr("Game guides"));
  const guide = node("section", "");
  guide.className = "guide-content";
  function show(active, title, description, example, theme) {
    for (const topic of topics.children) topic.setAttribute("aria-pressed", String(topic === active));
    const illustration = node("div", example);
    illustration.className = "guide-example";
    guide.replaceChildren(node("h3", title), node("p", tr(description)), illustration);
    if (theme) guide.append(button(tr("Play {0}", title), () => openGame(theme), true));
    guide.scrollTop = 0;
  }
  for (const theme of [featured, dragonTiger, ...baseGames.slice(1)]) {
    const label = gameName(theme[0]);
    const topic = button(label, () => show(topic, label, ...guideFor(theme[4]), theme));
    topics.append(topic);
  }
  for (const [label, description, example] of [
    ["Rummy sequences", "A sequence uses three or more consecutive cards of the same suit.", "3♥  4♥  5♥"],
    ["Rummy sets", "A set uses three or four cards of the same rank in different suits.", "8♠  8♥  8♦"],
  ]) {
    const topic = button(tr(label), () => show(topic, tr(label), description, example));
    topics.append(topic);
  }
  board.append(topics, guide);
  topics.firstElementChild.click();
};

get("#menu-sort").onclick = () => {
  drawerPage("Custom sorting");
  const draft = [...orderedThemes()].slice(0, 8);
  const slots = node("div", "");
  slots.className = "order-slots";
  const modes = node("select", "");
  modes.setAttribute("aria-label", tr("Sorting mode"));
  for (const [key, label] of [["custom", "Custom order"], ["featured", "Featured order"], ["name", "Name A–Z"], ["unfinished", "Unfinished first"]]) {
    const option = node("option", tr(label));
    option.value = key;
    modes.append(option);
  }
  modes.value = "custom";
  modes.onchange = () => { slots.hidden = modes.value !== "custom"; };
  const previews = [];
  const fields = draft.map((theme, index) => {
    const slot = node("label", tr("Slot {0}", index + 1));
    const preview = node("span", "");
    decorateTile(preview, theme);
    preview.setAttribute("aria-hidden", "true");
    previews.push(preview);
    const select = node("select", "");
    for (const candidate of themes) {
      const choice = node("option", gameName(candidate[0]));
      choice.value = candidate[0];
      select.append(choice);
    }
    select.value = theme[0];
    select.onchange = () => {
      const replacement = themes.find(candidate => candidate[0] === select.value);
      const other = draft.indexOf(replacement);
      if (other !== -1 && other !== index) {
        draft[other] = draft[index];
        fields[other].value = draft[other][0];
        decorateTile(previews[other], draft[other]);
      }
      draft[index] = replacement;
      decorateTile(preview, replacement);
    };
    slot.append(preview, select);
    slots.append(slot);
    return select;
  });
  board.append(modes, slots);
  controls.append(button(tr("Save"), () => {
    sortOrder = modes.value;
    customOrder = draft.map(theme => theme[0]);
    store("codexmaster-sort", sortOrder);
    store("codexmaster-custom-order", customOrder);
    render();
    dialog.close();
  }, true), button(tr("Cancel"), () => dialog.close()));
};

const updatesUrl = "https://github.com/zu-techT/teenpatti-galaxy/actions";
get("#menu-updates").onclick = () => {
  drawerPage("Version Update");
  const link = node("a", tr("Open build page"));
  link.href = updatesUrl;
  link.className = "update-link";
  board.append(node("p", tr("Installed version: {0}", appVersion)),
    node("p", tr("Open the Codexmaster build page in a browser to check for newer APKs.")), link);
};

let soundVolume = stored("codexmaster-sound", 30);
let musicVolume = stored("codexmaster-music", 60);
let audio;
let inGameMusic = false;
const lobbyBgm = new Audio("background.mp3");
lobbyBgm.loop = true;
const gameBgm = new Audio("game-bgm.mp3");
gameBgm.loop = true;
const tpLoungeBgm = new Audio("tp_audio/lounge_music_loop.wav");
tpLoungeBgm.loop = true;
const TP_SFX_FILES = [
  "button_tap", "card_deal", "card_flip", "chip_collect", "chip_place",
  "next_round", "pack_fold", "popup_close", "popup_open",
  "round_lose", "round_win", "showdown", "timer_tick", "timer_warning", "turn_start"
];
const TP_SFX_GAIN = {
  button_tap: 0.72,
  card_deal: 0.65,
  card_flip: 0.85,
  chip_collect: 0.9,
  chip_place: 0.78,
  next_round: 0.85,
  pack_fold: 0.82,
  popup_close: 0.72,
  popup_open: 0.78,
  round_lose: 0.9,
  round_win: 0.96,
  showdown: 0.95,
  timer_tick: 0.58,
  timer_warning: 0.78,
  turn_start: 0.85,
};
const tpSfxBuffers = new Map();
const tpSfxLoading = new Set();
const tpSfxLastAt = new Map();
let tpAudioPreloaded = false;
let coinDropBuffer = null;
let coinDropLoading = false;
let lastCoinDropAt = 0;

function ensureTpSfxLoaded(name) {
  if (!name || tpSfxBuffers.has(name) || tpSfxLoading.has(name) || !window.AudioContext) return;
  tpSfxLoading.add(name);
  try {
    audio ??= new window.AudioContext();
    fetch(`tp_audio/${name}.wav`)
      .then(res => (res.ok ? res.arrayBuffer() : Promise.reject()))
      .then(buf => audio.decodeAudioData(buf))
      .then(decoded => { tpSfxBuffers.set(name, decoded); })
      .catch(() => {})
      .finally(() => { tpSfxLoading.delete(name); });
  } catch {
    tpSfxLoading.delete(name);
  }
}

function preloadTpAudio() {
  if (tpAudioPreloaded) return;
  tpAudioPreloaded = true;
  TP_SFX_FILES.forEach(ensureTpSfxLoaded);
}

function playTpSfx(name, volMult = 1, minGapMs = 45) {
  if (!soundVolume || document.hidden || !name) return;
  const nowMs = Date.now();
  const prevAt = tpSfxLastAt.get(name) || 0;
  if (nowMs - prevAt < minGapMs) return;
  tpSfxLastAt.set(name, nowMs);
  ensureTpSfxLoaded(name);
  const gainScale = (TP_SFX_GAIN[name] ?? 0.8) * volMult;
  const vol = Math.min(1, Math.max(0.08, (soundVolume / 80) * gainScale));
  try {
    const decoded = tpSfxBuffers.get(name);
    if (decoded && audio) {
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const src = audio.createBufferSource();
      const gain = audio.createGain();
      src.buffer = decoded;
      gain.gain.setValueAtTime(vol, audio.currentTime);
      src.connect(gain).connect(audio.destination);
      src.onended = () => { src.disconnect(); gain.disconnect(); };
      src.start(audio.currentTime);
      return;
    }
  } catch {}
  try {
    const fallback = new Audio(`tp_audio/${name}.wav`);
    fallback.volume = vol;
    fallback.play().catch(() => {});
  } catch {}
}

function ensureCoinDropLoaded() {
  if (coinDropBuffer || coinDropLoading || !window.AudioContext) return;
  coinDropLoading = true;
  try {
    audio ??= new window.AudioContext();
    fetch("coins-drop.mp3")
      .then(res => res.arrayBuffer())
      .then(buf => audio.decodeAudioData(buf))
      .then(decoded => { coinDropBuffer = decoded; })
      .catch(() => {})
      .finally(() => { coinDropLoading = false; });
  } catch {
    coinDropLoading = false;
  }
}

function playCoinDrop() {
  if (!soundVolume || document.hidden) return;
  const nowMs = Date.now();
  if (nowMs - lastCoinDropAt < 80) return;
  lastCoinDropAt = nowMs;
  ensureCoinDropLoaded();
  try {
    if (coinDropBuffer && audio) {
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const src = audio.createBufferSource();
      const gain = audio.createGain();
      src.buffer = coinDropBuffer;
      const now = audio.currentTime;
      const vol = Math.min(1, Math.max(0.15, soundVolume / 45));
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 1.35);
      src.connect(gain).connect(audio.destination);
      src.onended = () => { src.disconnect(); gain.disconnect(); };
      src.start(now, 0.06, 1.35);
      return;
    }
  } catch {}
  try {
    const fallback = new Audio("coins-drop.mp3");
    fallback.volume = Math.min(1, Math.max(0.15, soundVolume / 45));
    fallback.currentTime = 0.06;
    fallback.play().catch(() => {});
  } catch {}
}

function playTone(frequency, volume, duration) {
  if (!volume || document.hidden || !window.AudioContext) return;
  try {
    audio ??= new window.AudioContext();
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(Math.min(100, volume) / 1600, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    oscillator.start(now);
    oscillator.stop(now + duration);
  } catch {}
}

function syncMusic() {
  if (!musicVolume || document.hidden || !loggedIn || !accountScreen.hidden) {
    lobbyBgm.pause();
    gameBgm.pause();
    tpLoungeBgm.pause();
    stopHrBgm(false);
    return;
  }
  const vol = Math.min(1, Math.max(0, musicVolume / 100));
  const isTpTable = !hubScreen.hidden && hubScreen.className === "hub-tptable";
  const isStreetRace = !hubScreen.hidden && hubScreen.className === "hub-streetrace";
  const isJhandiMunda = !hubScreen.hidden && hubScreen.className === "hub-jhandimunda";
  const isClassicRl = !hubScreen.hidden && hubScreen.className === "hub-classicroulette";
  const isArenaWav = !hubScreen.hidden && (
    hubScreen.className === "hub-horseracing" ||
    hubScreen.className === "hub-cricketstar" ||
    hubScreen.className === "hub-royalroulette"
  );
  if (isClassicRl) {
    lobbyBgm.pause();
    gameBgm.pause();
    tpLoungeBgm.pause();
    stopHrBgm(false);
  } else if (isTpTable) {
    lobbyBgm.pause();
    gameBgm.pause();
    stopHrBgm(false);
    tpLoungeBgm.volume = Math.min(1, Math.max(0, vol * 0.58));
    tpLoungeBgm.play().catch(() => {});
  } else if (isArenaWav) {
    lobbyBgm.pause();
    gameBgm.pause();
    tpLoungeBgm.pause();
    syncHrBgmPlayback(vol * 0.72);
  } else if (inGameMusic) {
    lobbyBgm.pause();
    tpLoungeBgm.pause();
    stopHrBgm(false);
    gameBgm.volume = vol;
    gameBgm.play().catch(() => {});
  } else {
    gameBgm.pause();
    tpLoungeBgm.pause();
    stopHrBgm(false);
    lobbyBgm.volume = vol;
    lobbyBgm.play().catch(() => {});
  }
}

const HR_WAV_CLIPS = ["hr_bgm_lobby", "hr_bgm_race", "hr_sfx_horn", "hr_sfx_ready_go", "hr_sfx_win", "hr_sfx_coins"];
const CS_WAV_CLIPS = [
  "cs_bgm_main", "cs_bgm_free", "cs_sfx_click", "cs_sfx_turbo",
  "cs_sfx_spin_start", "cs_sfx_reel_stop", "cs_sfx_wild_reel", "cs_sfx_wild_hit",
  "cs_sfx_win", "cs_sfx_big_win", "cs_sfx_free_start", "cs_sfx_fireball",
];
const RR_WAV_CLIPS = [
  "rr_bgm_lounge", "rr_sfx_wheel_spin", "rr_sfx_ball_rattle", "rr_sfx_ball_drop",
  "rr_sfx_wheel_stop", "rr_sfx_chip_place", "rr_sfx_chip_select", "rr_sfx_click",
  "rr_sfx_clear", "rr_sfx_undo", "rr_sfx_round_start", "rr_sfx_tick", "rr_sfx_warn",
  "rr_sfx_win", "rr_sfx_big_win", "rr_sfx_no_win", "rr_sfx_popup_open", "rr_sfx_popup_close",
];
const hrWavBuffers = new Map();
const hrWavLoading = new Set();
const hrPendingPlays = new Set();
let hrBgmName = "";
let hrBgmLoop = true;
let hrBgmActiveName = "";
let hrBgmSrcNode = null;
let hrBgmGainNode = null;
let hrLastSfxAt = {};

function normHrClipName(src) {
  return String(src || "").replace(/^(?:hr|cs|rr)_audio\//, "").replace(/\.(?:wav|m4a)$/, "");
}

function ensureHrClipLoaded(name) {
  const key = normHrClipName(name);
  if (!key || hrWavBuffers.has(key) || hrWavLoading.has(key) || typeof fetch !== "function" || !window.AudioContext) return;
  hrWavLoading.add(key);
  try {
    audio ??= new window.AudioContext();
    const dir = key.startsWith("cs_") ? "cs_audio" : (key.startsWith("rr_") ? "rr_audio" : "hr_audio");
    fetch(`${dir}/${key}.wav`)
      .then(res => res.arrayBuffer())
      .then(buf => audio.decodeAudioData(buf))
      .then(decoded => {
        hrWavBuffers.set(key, decoded);
        if (hrBgmName === key) syncMusic();
        const inArena = !hubScreen.hidden && (
          hubScreen.className === "hub-horseracing" ||
          hubScreen.className === "hub-cricketstar" ||
          hubScreen.className === "hub-royalroulette"
        );
        if (hrPendingPlays.delete(key) && inArena) {
          playHrWav(key);
        }
      })
      .catch(() => {})
      .finally(() => { hrWavLoading.delete(key); });
  } catch {
    hrWavLoading.delete(key);
  }
}

function preloadHrAudio() {
  HR_WAV_CLIPS.forEach(ensureHrClipLoaded);
}

function preloadCsAudio() {
  CS_WAV_CLIPS.forEach(ensureHrClipLoaded);
}

function preloadRrAudio() {
  RR_WAV_CLIPS.forEach(ensureHrClipLoaded);
}

function stopHrBgm(clearName = true) {
  if (clearName) hrBgmName = "";
  hrBgmActiveName = "";
  if (hrBgmSrcNode) {
    try { hrBgmSrcNode.onended = null; hrBgmSrcNode.stop(); hrBgmSrcNode.disconnect(); } catch {}
    hrBgmSrcNode = null;
  }
  if (hrBgmGainNode) {
    try { hrBgmGainNode.disconnect(); } catch {}
    hrBgmGainNode = null;
  }
}

function syncHrBgmPlayback(gainVal) {
  if (!hrBgmName) { stopHrBgm(false); return; }
  ensureHrClipLoaded(hrBgmName);
  const decoded = hrWavBuffers.get(hrBgmName);
  if (!decoded || !audio) return;
  try {
    if (audio.state === "suspended") audio.resume().catch(() => {});
    if (hrBgmSrcNode && hrBgmActiveName === hrBgmName) {
      if (hrBgmGainNode) hrBgmGainNode.gain.setValueAtTime(gainVal, audio.currentTime);
      return;
    }
    stopHrBgm(false);
    const src = audio.createBufferSource();
    const gain = audio.createGain();
    src.buffer = decoded;
    src.loop = hrBgmLoop;
    gain.gain.setValueAtTime(gainVal, audio.currentTime);
    src.connect(gain).connect(audio.destination);
    src.onended = () => {
      if (hrBgmSrcNode === src) { hrBgmSrcNode = null; hrBgmGainNode = null; hrBgmActiveName = ""; }
      try { src.disconnect(); gain.disconnect(); } catch {}
    };
    hrBgmSrcNode = src;
    hrBgmGainNode = gain;
    hrBgmActiveName = hrBgmName;
    src.start(audio.currentTime);
  } catch {}
}

function setHrBgm(src, loop = true) {
  const key = normHrClipName(src);
  if (!key) {
    stopHrBgm(true);
    return;
  }
  hrBgmLoop = loop;
  if (hrBgmName !== key) {
    stopHrBgm(false);
    hrBgmName = key;
  }
  syncMusic();
}

function playHrWav(name, volMult = 1) {
  if (!soundVolume || document.hidden || !window.AudioContext) return false;
  const key = normHrClipName(name);
  const decoded = hrWavBuffers.get(key);
  if (!decoded) {
    if (key.startsWith("hr_sfx_") || key === "cs_sfx_free_start" || key === "cs_sfx_big_win" || key === "cs_sfx_wild_reel" || key === "cs_sfx_fireball") {
      hrPendingPlays.add(key);
    }
    ensureHrClipLoaded(key);
    return false;
  }
  if (!audio) return false;
  try {
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const src = audio.createBufferSource();
    const gain = audio.createGain();
    const vol = Math.min(1, Math.max(0.08, (soundVolume / 85) * volMult));
    src.buffer = decoded;
    gain.gain.setValueAtTime(vol, audio.currentTime);
    src.connect(gain).connect(audio.destination);
    src.onended = () => { try { src.disconnect(); gain.disconnect(); } catch {} };
    src.start(audio.currentTime);
    return true;
  } catch {
    return false;
  }
}

function playCsSfx(key, volMult = 1, minGap = 45) {
  if (!soundVolume || document.hidden || !window.AudioContext) return false;
  const nowMs = Date.now();
  if (nowMs - (hrLastSfxAt[key] || 0) < minGap) return false;
  hrLastSfxAt[key] = nowMs;
  return playHrWav(key, volMult);
}

let hrAudioPreloaded = false;
function playHrSfx(kind) {
  if (!hrAudioPreloaded) { hrAudioPreloaded = true; preloadHrAudio(); }
  if (!soundVolume || document.hidden || !window.AudioContext) return;
  const nowMs = Date.now();
  const minGap = kind === "hoof" ? 135 : (kind === "chip" ? 28 : 35);
  if (nowMs - (hrLastSfxAt[kind] || 0) < minGap) return;
  hrLastSfxAt[kind] = nowMs;
  if (kind === "horn") { playHrWav("hr_sfx_horn", 1.05); return; }
  if (kind === "ready_go") { playHrWav("hr_sfx_ready_go", 1.1); return; }
  if (kind === "win") { playHrWav("hr_sfx_win", 1.0); return; }
  if (kind === "coins") { playHrWav("hr_sfx_coins", 1.05); return; }
  try {
    audio ??= new window.AudioContext();
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const now = audio.currentTime;
    const baseGain = Math.min(0.45, Math.max(0.05, soundVolume / 180));
    const beep = (freq, endFreq, dur, type = "sine", startOffset = 0, volScale = 1) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t0 = now + startOffset;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
      gain.gain.setValueAtTime(baseGain * volScale, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(audio.destination);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
      osc.start(t0);
      osc.stop(t0 + dur);
    };
    if (kind === "tap") {
      beep(540, 390, 0.045, "sine", 0, 0.65);
    } else if (kind === "select") {
      beep(860, 1280, 0.055, "triangle", 0, 0.85);
    } else if (kind === "chip") {
      beep(1720, 920, 0.042, "triangle", 0, 0.9);
      beep(240, 110, 0.065, "sine", 0.005, 0.75);
    } else if (kind === "tick") {
      beep(780, 560, 0.035, "sine", 0, 0.55);
    } else if (kind === "warn") {
      beep(980, 1240, 0.085, "triangle", 0, 0.9);
    } else if (kind === "bell") {
      [0, 0.13].forEach(off => {
        beep(1140, 1090, 0.28, "triangle", off, 1.0);
        beep(1710, 1640, 0.24, "sine", off, 0.7);
      });
    } else if (kind === "hoof") {
      beep(96, 52, 0.052, "triangle", 0, 0.55);
      beep(118, 62, 0.045, "sine", 0.055, 0.42);
    } else if (kind === "finish") {
      beep(523.25, 523.25, 0.18, "triangle", 0, 0.95);
      beep(659.25, 659.25, 0.22, "triangle", 0.07, 0.95);
      beep(783.99, 783.99, 0.3, "triangle", 0.14, 1.0);
    } else if (kind === "payout") {
      [660, 880, 1100, 1320].forEach((f, idx) => beep(f, f * 1.04, 0.12, "sine", idx * 0.055, 0.85));
    }
  } catch {}
}

document.addEventListener("visibilitychange", syncMusic);
document.addEventListener("click", event => {
  const btn = event.target.closest("button:not(:disabled)");
  if (!btn) return;
  if (btn.closest(".hub-tptable, .hub-tplobby")) {
    playTpSfx("button_tap", 0.9, 35);
    return;
  }
  if (btn.closest(".hub-horseracing")) {
    playHrSfx("tap");
    return;
  }
  if (btn.closest(".hub-cricketstar")) {
    playCsSfx("cs_sfx_click", 0.85, 25);
    return;
  }
  if (btn.closest(".hub-jhandimunda, .hub-royalroulette, .hub-classicroulette")) {
    playCsSfx("rr_sfx_click", 0.85, 25);
    return;
  }
  playTone(480, soundVolume, .07);
}, true);
document.addEventListener("pointerdown", () => {
  ensureCoinDropLoaded();
  if (musicVolume) syncMusic();
}, { once: true });

function renderSettings() {
  get("#title").textContent = tr("Settings");
  const rows = [
    ["Sound", "🔊", soundVolume, value => { soundVolume = value; store("codexmaster-sound", value); playTone(480, value, .09); }],
    ["Music", "♫", musicVolume, value => { musicVolume = value; store("codexmaster-music", value); syncMusic(); }],
  ];
  board.replaceChildren(...rows.map(([name, icon, value, save]) => {
    const label = node("label", icon + " " + tr(name));
    label.className = "audio-row";
    const slider = node("input", "");
    slider.type = "range";
    slider.min = "0";
    slider.max = "100";
    slider.value = value;
    slider.oninput = () => save(Number(slider.value));
    label.append(slider);
    return label;
  }));
  const languages = node("div", "");
  languages.className = "language-options";
  for (const [code, label] of [["en", "English"], ["hi", "हिंदी"]]) {
    const option = button(label, () => { selectLanguage(code); renderSettings(); });
    option.lang = code;
    option.setAttribute("aria-pressed", String(code === language));
    languages.append(option);
  }
  const field = node("input", "");
  field.type = "checkbox";
  field.checked = smoothScroll;
  field.onchange = () => { smoothScroll = field.checked; store("codexmaster-smooth-scroll", smoothScroll); };
  const toggle = node("label", tr("Smooth game shelf scrolling"));
  toggle.className = "settings-toggle";
  toggle.prepend(field);
  board.append(languages, toggle, node("p", tr("Installed version: {0}", appVersion)));
  controls.replaceChildren(button(tr("Earn Rs"), showEarnPoints), button(tr("Personal Records"), showRecords));
}

get("#menu-settings").onclick = () => {
  drawerPage("Settings");
  renderSettings();
};

const accountScreen = get("#account-screen");
const accountPicker = get("#account-saved");
const accountLastLogin = get("#account-last-login");
const accountSelectView = get("#account-select-view");
const accountOtherView = get("#account-other-view");
const mobileForm = get("#mobile-form");
const mobileNumber = get("#mobile-number");
const accountStatus = get("#account-status");
const lobbySections = document.querySelectorAll(".club-header,.club-lobby,.club-footer");
const lastLogins = stored("codexmaster-last-logins", {});

function renderAccountPicker() {
  const previous = accountPicker.value || activeAccount;
  const optionsList = [];
  for (const [id, lastDigits] of Object.entries(savedPhones)) {
    optionsList.push([id, tr("Mobile ending {0}", lastDigits)]);
  }
  optionsList.push(["guest", tr("Local Guest")]);
  accountPicker.replaceChildren(...optionsList.map(([id, label]) => {
    const opt = node("option", label);
    opt.value = id;
    return opt;
  }));
  accountPicker.value = optionsList.some(([id]) => id === previous) ? previous : optionsList[0][0];
  updateLastLoginText();
}

function updateLastLoginText() {
  const stamp = lastLogins[accountPicker.value];
  accountLastLogin.textContent = stamp ? tr("Last login {0}", stamp) : tr("New account · Rs 10");
}
accountPicker.onchange = updateLastLoginText;

function showAccountScreen() {
  stopCountdown();
  hubCleanup();
  hubCleanup = () => {};
  inGameMusic = false;
  if (drawer.open) drawer.close();
  if (featureModal.open) featureModal.close();
  hubScreen.hidden = true;
  hubScreen.replaceChildren();
  hubBackHandler = null;
  if (dialog.open) { reset(); dialog.close(); }
  loggedIn = false;
  store("codexmaster-logged-in", false);
  syncMusic();
  lobbySections.forEach(section => { section.hidden = true; });
  accountScreen.hidden = false;
  accountSelectView.hidden = false;
  accountOtherView.hidden = true;
  mobileNumber.value = "";
  accountStatus.textContent = "";
  get("#login-version").textContent = `${tr("Version")} : ${appVersion}`;
  renderAccountPicker();
}

function enterLobby(account) {
  activeAccount = account;
  loggedIn = true;
  inGameMusic = false;
  lastLogins[account] = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  store("codexmaster-last-logins", lastLogins);
  store("codexmaster-active-account", account);
  store("codexmaster-logged-in", true);
  loadProfile();
  loadWallet();
  records = stored(recordsKey(), {});
  vaultPoints = stored(vaultKey(), 0);
  renderProfile();
  accountScreen.hidden = true;
  mobileNumber.value = "";
  accountStatus.textContent = "";
  lobbySections.forEach(section => { section.hidden = false; });
  search.value = "";
  render();
  syncMusic();
}

get("#menu-account").onclick = showAccountScreen;
get("#account-login").onclick = () => enterLobby(accountPicker.value || "guest");
get("#account-other").onclick = () => {
  accountSelectView.hidden = true;
  accountOtherView.hidden = false;
  accountStatus.textContent = "";
  mobileNumber.focus();
};
get("#account-back").onclick = () => {
  accountSelectView.hidden = false;
  accountOtherView.hidden = true;
  accountStatus.textContent = "";
};
get("#account-guest").onclick = () => enterLobby("guest");
get("#login-support").onclick = () => { accountStatus.textContent = tr("Support") + ": raj.lvgames.shop"; };
get("#login-site-open").onclick = () => { accountStatus.textContent = "codexmaster.com · " + tr("Offline arcade mode"); };
get("#login-tc").onclick = () => { accountStatus.textContent = tr("18+ entertainment arcade. All balances stay local on this device."); };
get("#login-privacy").onclick = () => { accountStatus.textContent = tr("Your profiles and mobile keys stay stored locally on this device."); };
mobileForm.onsubmit = async event => {
  event.preventDefault();
  const digits = mobileNumber.value.trim().replace(/[\s()-]/g, "");
  const local = /^(?:\+91|91)?([6-9][0-9]{9})$/.exec(digits)?.[1];
  if (!local) {
    accountStatus.textContent = tr("Enter a valid 10-digit Indian mobile number.");
    return;
  }
  const submit = mobileForm.querySelector("button[type=submit]");
  submit.disabled = true;
  try {
    let salt = stored("codexmaster-phone-salt", null);
    if (!salt) {
      salt = [...crypto.getRandomValues(new Uint8Array(16))].join(".");
      if (!store("codexmaster-phone-salt", salt)) throw new Error("Storage unavailable");
    }
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ":" + local));
    const key = "phone-" + [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    if (accountScreen.hidden) return;
    const lastDigits = local.slice(-4);
    if (!store("codexmaster-phone-profiles", { ...savedPhones, [key]: lastDigits })) throw new Error("Storage unavailable");
    savedPhones[key] = lastDigits;
    enterLobby(key);
  } catch {
    accountStatus.textContent = tr("Could not save this profile on this device. Try Guest.");
  } finally {
    submit.disabled = false;
  }
};

function openAvatarPicker() {
  openPromoModal(card => {
    const statusLine = el("p", "promo-status");
    const grid = el("div", "avatar-grid");
    const uploadWrap = el("label", "📷 " + tr("Upload Photo"));
    uploadWrap.className = "btn-blue";
    uploadWrap.style.cursor = "pointer";
    uploadWrap.style.padding = "8px 14px";
    uploadWrap.style.borderRadius = "10px";
    const fileInput = node("input", "");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.hidden = true;
    fileInput.onchange = () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = 160;
          canvas.height = 160;
          const ctx = canvas.getContext("2d");
          const s = Math.min(img.width, img.height);
          ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 160, 160);
          profile.photo = canvas.toDataURL("image/jpeg", 0.8);
          saveProfile();
          renderProfile();
          openProfileDrawer();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    };
    uploadWrap.append(fileInput);

    for (let i = 0; i < 12; i++) {
      const btn = button("", () => {
        profile.avatarIndex = i;
        profile.photo = "";
        saveProfile();
        renderProfile();
        openProfileDrawer();
      });
      btn.className = "avatar-choice" + (!profile.photo && profile.avatarIndex === i ? " active" : "");
      const sp = el("span", "avatar-sprite");
      applyAvatar(sp, { avatarIndex: i, photo: "" });
      btn.append(sp);
      grid.append(btn);
    }
    card.append(el("div", "promo-badge", tr("CHANGE THE AVATAR")), uploadWrap, grid, statusLine);
  });
}

function openProfileDrawer() {
  openPromoModal(card => {
    card.className = "profile-drawer";
    const avCol = el("div", "pd-av-col");
    const av = el("span", "avatar-sprite");
    applyAvatar(av);
    const editAv = button(tr("Edit"), openAvatarPicker);
    editAv.className = "pd-edit-btn";
    avCol.append(av, editAv);

    const metaCol = el("div", "");
    const nameRow = el("div", "pd-name-row");
    const nameStrong = el("strong", "", profile.name);
    const editNameBtn = button("✎", () => {
      const form = node("form", "");
      form.className = "profile-form";
      const input = node("input", "");
      input.maxLength = 24;
      input.required = true;
      input.value = profile.name;
      const saveBtn = button(tr("Save"), () => {}, true);
      saveBtn.type = "submit";
      form.append(input, saveBtn);
      form.onsubmit = e => {
        e.preventDefault();
        if (!input.value.trim()) return;
        profile.name = input.value.trim();
        saveProfile();
        renderProfile();
        openProfileDrawer();
      };
      nameRow.replaceWith(form);
      input.focus();
    });
    editNameBtn.className = "pd-edit-btn";
    nameRow.append(nameStrong, editNameBtn);
    metaCol.append(nameRow, el("div", "pd-vip", tr("VIP")), el("div", "", tr("ID {0}", profile.id)));

    const head = el("div", "pd-head");
    head.append(avCol, metaCol);

    const rows = el("div", "pd-rows");
    const bal = totalRs();
    const winnings = Math.max(0, Math.round((bal - wallet.deposit) * 100) / 100);
    for (const [label, val] of [
      [tr("Deposited"), `₹${wallet.deposit}`],
      [tr("Winnings"), `₹${winnings}`],
      [tr("TotalCash"), `₹${bal}`],
      [tr("Bonus"), `₹${wallet.bonus}`],
    ]) {
      const r = el("div", "pd-row");
      r.append(el("span", "", label), el("strong", "", val));
      rows.append(r);
    }

    const mobileLabel = phoneAccount() && savedPhones[activeAccount]
      ? `+91 ••••••${savedPhones[activeAccount]}`
      : tr("Guest");
    const mobRow = el("div", "pd-row");
    mobRow.append(el("span", "", tr("Mobile")), el("strong", "", mobileLabel));
    const swBtn = button(tr("Switch Account >>"), showAccountScreen);
    swBtn.className = "btn-blue";
    card.replaceChildren(head, rows, mobRow, swBtn);
  });
}

get("#edit-profile").onclick = openProfileDrawer;

const rule = text => { get("#instructions").textContent = text; };

function memory(symbols, finish, level, random) {
  symbols = [...symbols, ...["🔥", "🎵", "🌍", "🍇"].slice(0, level === 1 ? 0 : Math.floor(level / 2))];
  rule(tr("Turn over two cards at a time. Find all {0} pairs.", symbols.length));
  board.className = "memory";
  const deck = shuffle([...symbols, ...symbols], random);
  let first;
  let timer;
  let attempts = 0;
  let pairs = 0;
  board.append(...deck.map((symbol, index) => {
    const card = button("◆", () => {
      if (timer || first === card) return;
      card.textContent = symbol;
      card.setAttribute("aria-label", tr("{0} at card {1}", symbol, index + 1));
      if (!first) { first = card; return; }
      status.textContent = tr("Attempts {0}", ++attempts);
      if (first.textContent === symbol) {
        for (const match of [first, card]) { match.disabled = true; match.classList.add("solved"); }
        first = null;
        if (++pairs === symbols.length) finish(attempts, "attempts");
        return;
      }
      timer = setTimeout(() => {
        for (const shown of [first, card]) {
          shown.textContent = "◆";
          shown.setAttribute("aria-label", shown.dataset.hidden);
        }
        first = null;
        timer = null;
      }, 650);
    });
    card.dataset.hidden = tr("Hidden card {0}", index + 1);
    card.setAttribute("aria-label", card.dataset.hidden);
    return card;
  }));
  cleanup = () => clearTimeout(timer);
}
function order(ranks, finish, level, random) {
  rule(tr("Select the displayed items from lowest to highest. Ace is low."));
  board.className = "grid";
  const sorted = shuffle(ranks, random).slice(0, level === 1 ? 9 : Math.min(ranks.length, level + 4)).sort((a,b) => ranks.indexOf(a) - ranks.indexOf(b));
  let next = 0;
  let mistakes = 0;
  board.append(...shuffle(sorted, random).map(rank => {
    const card = button(rank, () => {
      if (sorted[next] !== rank) { status.textContent = tr("Try the lowest remaining item."); mistakes++; return; }
      card.disabled = true;
      card.classList.add("solved");
      next++;
      status.textContent = next + " / " + sorted.length;
      if (next === sorted.length) finish(mistakes, "mistakes");
    });
    return card;
  }));
}
function adjacent(a, b) {
  return Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) + Math.abs(a % 3 - b % 3) === 1;
}
function slide(icon, finish, level, random) {
  rule(tr("Slide neighboring tiles into the empty space. Arrange 1–8 in order."));
  board.className = "grid";
  const values = [1,2,3,4,5,6,7,8,0];
  let blank = 8;
  let moves = 0;
  const solved = () => values.every((value, index) => value === (index + 1) % 9);
  function swap(index) {
    [values[blank], values[index]] = [values[index], values[blank]];
    blank = index;
  }
  do {
    let previous = -1;
    for (let step = 0; step < (level === 1 ? 23 : level * 4 + 3); step++) {
      const [next] = shuffle(values.map((_, i) => i).filter(i => i !== previous && adjacent(i, blank)), random);
      previous = blank;
      swap(next);
    }
  } while (solved());
  const cells = values.map((_, i) => button("", () => {
    swap(i);
    status.textContent = tr("Moves {0}", ++moves);
    draw();
    if (solved()) finish(moves, "moves");
  }));
  function draw() {
    cells.forEach((cell,i) => {
      cell.textContent = values[i] ? values[i] + " " + icon : "–";
      cell.disabled = solved() || !adjacent(i, blank);
    });
  }
  board.append(...cells);
  draw();
}
function lights(scramble, finish, level, random) {
  rule(tr("Turn off every light. Each tap flips the selected tile and its edge neighbors."));
  board.className = "grid";
  const on = Array(9).fill(false);
  let moves = 0;
  function toggle(i) { on.forEach((_,j) => { if (i === j || adjacent(i,j)) on[j] = !on[j]; }); }
  shuffle(on.map((_,i) => i), random).slice(0, level === 1 ? scramble : level).forEach(toggle);
  if (!on.some(Boolean)) toggle(4);
  const cells = on.map((_,i) => button("", () => {
    toggle(i);
    status.textContent = tr("Moves {0}", ++moves);
    draw();
    if (!on.some(Boolean)) finish(moves, "moves");
  }));
  function draw() {
    cells.forEach((cell,i) => {
      cell.textContent = on[i] ? "✦" : "○";
      cell.classList.toggle("solved", on[i]);
      cell.setAttribute("aria-label", tr(on[i] ? "Light {0} on" : "Light {0} off", i + 1));
      cell.disabled = !on.some(Boolean);
    });
  }
  board.append(...cells);
  draw();
}
function timing(width, finish, level, random) {
  width = Math.max(6, width - (level - 1));
  const goal = level === 1 ? 5 : level + 4;
  rule(tr("Tap Hit when the marker crosses the green zone. Land {0} hits.", goal));
  const meter = node("div", "");
  meter.className = "meter";
  const zone = node("div", "");
  zone.className = "zone";
  const marker = node("div", "");
  marker.className = "marker";
  meter.append(zone, marker);
  board.append(meter);
  let target;
  let hits = 0;
  let attempts = 0;
  let position = 0;
  let frame;
  let previous;
  let distance = 0;
  function setTarget() {
    target = 10 + random() * (80 - width);
    zone.style.left = target + "%";
    zone.style.width = width + "%";
  }
  function tick(time) {
    if (previous !== undefined) distance += Math.min(40, time - previous) * (0.069 + (level - 1) * 0.004 + hits * 0.008);
    previous = time;
    position = 100 - Math.abs(distance % 200 - 100);
    marker.style.left = position + "%";
    frame = requestAnimationFrame(tick);
  }
  const hit = button(tr("Hit"), () => {
    attempts++;
    if (position >= target && position <= target + width) {
      hits++;
      if (hits === goal) {
        cancelAnimationFrame(frame);
        hit.disabled = true;
        finish(attempts, "attempts");
        return;
      }
      setTarget();
    }
    status.textContent = tr("Hits {0} / {1} · attempts {2}", hits, goal, attempts);
  }, true);
  controls.prepend(hit);
  setTarget();
  frame = requestAnimationFrame(tick);
  cleanup = () => cancelAnimationFrame(frame);
}
function rankDuel(_, finish, level, random) {
  rule(tr("Both cards are visible. Choose the side with the higher rank, or Equal. Ace is low."));
  board.className = "duel-board";
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const outcomes = shuffle([0, 0, 0, 1, 1, 1, 2, 2], random);
  let round = 0;
  let misses = 0;
  const dragonCard = node("strong", "");
  const tigerCard = node("strong", "");
  for (const [label, card] of [["🐉 " + tr("Dragon"), dragonCard], ["🐅 " + tr("Tiger"), tigerCard]]) {
    const side = node("div", "");
    side.className = "duel-side";
    side.append(node("span", label), card);
    board.append(side);
  }
  const choices = ["Dragon", "Tiger", "Equal"].map((label, index) => button(tr(label), () => {
    choices.forEach(choice => { choice.disabled = true; });
    const answer = outcomes[round];
    if (index !== answer) misses++;
    status.textContent = index === answer ? tr("Correct!") : answer === 2 ? tr("The ranks are equal.") : tr("{0} has the higher rank.", tr(answer === 0 ? "Dragon" : "Tiger"));
    const done = ++round === outcomes.length;
    const advance = button(tr(done ? "See result" : "Next pair"), () => {
      advance.remove();
      if (done) finish(misses, "mistakes");
      else deal();
    }, true);
    controls.append(advance);
  }));
  controls.prepend(...choices);
  function deal() {
    const low = Math.floor(random() * (outcomes[round] === 2 ? 13 : 12));
    const high = low + 1 + Math.floor(random() * (12 - low));
    const dragonRank = outcomes[round] === 0 ? high : low;
    const tigerRank = outcomes[round] === 1 ? high : low;
    dragonCard.textContent = ranks[dragonRank] + " ♠";
    tigerCard.textContent = ranks[tigerRank] + " ♥";
    choices.forEach(choice => { choice.disabled = false; });
    status.textContent = tr("Round {0} / {1}", round + 1, outcomes.length);
  }
  deal();
}

function minesPlay(bombCount, finish, level, random) {
  const mines = Math.min(5, Math.max(2, (bombCount || 3) + (level - 1)));
  const totalCells = 12;
  const safeGoal = totalCells - mines;
  rule(tr("Open tiles to collect every glowing gem while avoiding hidden bombs."));
  board.className = "wide-grid";
  const bombs = new Set(shuffle(Array.from({ length: totalCells }, (_, i) => i), random).slice(0, mines));
  let safeFound = 0;
  let moves = 0;
  let ended = false;
  const cells = Array.from({ length: totalCells }, (_, i) => {
    const btn = button("?", () => {
      if (ended || btn.disabled) return;
      moves += 1;
      if (bombs.has(i)) {
        ended = true;
        cells.forEach((c, idx) => {
          c.disabled = true;
          if (bombs.has(idx)) c.textContent = "💣";
        });
        status.textContent = tr("Boom! Tap Restart to try again.");
        return;
      }
      btn.textContent = "💎";
      btn.classList.add("solved");
      btn.disabled = true;
      safeFound += 1;
      status.textContent = tr("Gems {0} / {1}", safeFound, safeGoal);
      if (safeFound >= safeGoal) {
        ended = true;
        cells.forEach((c, idx) => {
          c.disabled = true;
          if (bombs.has(idx)) c.textContent = "💣";
        });
        finish(moves, "moves");
      }
    });
    return btn;
  });
  board.append(...cells);
  status.textContent = tr("Gems {0} / {1}", 0, safeGoal);
}

const splashFill = get("#splash-progress-fill");
const splashPercent = get("#splash-percent");
const splashBar = get(".splash-progress");
let loadingFinished = false;

splash.addEventListener("cancel", event => {
  if (!loadingFinished) event.preventDefault();
});

function routeAfterLoading() {
  loadingFinished = true;
  if (splash.open) splash.close();
  if (loggedIn && isValidAccount(activeAccount)) enterLobby(activeAccount);
  else showAccountScreen();
}

function startLoading() {
  translatePage();
  splash.showModal();
  const duration = 1500;
  let start = null;
  function step(timestamp) {
    if (start === null) start = timestamp;
    const progress = Math.min(100, Math.floor(((timestamp - start) / duration) * 100));
    splashFill.style.width = progress + "%";
    splashPercent.textContent = progress + "%";
    splashBar.setAttribute("aria-valuenow", String(progress));
    if (progress < 100) requestAnimationFrame(step);
    else setTimeout(routeAfterLoading, 160);
  }
  requestAnimationFrame(step);
}

startLoading();
