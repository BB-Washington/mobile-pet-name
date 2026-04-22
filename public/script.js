const SAVE_PREFIX = "VPET1";
const AUTOSAVE_KEY = "petbudget-pal-autosave";
const THEME_KEY = "petbudget-pal-theme";
const SAVE_VERSION = 2;

const DEFAULT_PET = {
  day: 1,
  actionsTaken: 0,
  stage: "New Friend",
  mood: "Curious",
  difficultyKey: "normal",
  budget: 120,
  totalSpent: 0,
  tricksLearned: 0,
  shiftsCompleted: 0,
  perfectShifts: 0,
  shoppingTrips: 0,
  badges: [],
  history: [],
  spending: {
    food: 0,
    health: 0,
    fun: 0,
    supplies: 0
  },
  stats: {
    nutrition: 74,
    energy: 78,
    cleanliness: 75,
    health: 82,
    happiness: 80
  }
};

const PET_LOOKS = {
  dog: {
    happy: "🐶",
    energetic: "🐕",
    sick: "🐾",
    sad: "🐺",
    balanced: "🐶"
  },
  cat: {
    happy: "🐱",
    energetic: "🐈",
    sick: "😿",
    sad: "🐈⬛",
    balanced: "🐱"
  },
  bunny: {
    happy: "🐰",
    energetic: "🐇",
    sick: "🥺",
    sad: "🐰",
    balanced: "🐰"
  },
  dragon: {
    happy: "🐉",
    energetic: "🐲",
    sick: "🐉",
    sad: "🦎",
    balanced: "🐲"
  }
};

const STAT_LABELS = {
  nutrition: "Nutrition",
  energy: "Energy",
  cleanliness: "Cleanliness",
  health: "Health",
  happiness: "Happiness"
};

const PET_TYPE_LABELS = {
  dog: "Dog",
  cat: "Cat",
  bunny: "Bunny",
  dragon: "Mini Dragon"
};

const DIFFICULTY_LEVELS = [
  {
    key: "easy",
    label: "Cozy",
    description: "Slower stat decay, slightly cheaper care, and stronger chore rewards.",
    decay: 0.8,
    cost: 0.85,
    reward: 1.2
  },
  {
    key: "normal",
    label: "Normal",
    description: "Slightly forgiving decay, slightly cheaper care, and a little more pay.",
    decay: 0.9,
    cost: 0.95,
    reward: 1.1
  },
  {
    key: "hard",
    label: "Challenge",
    description: "Faster decay, more expensive care, and smaller chore rewards.",
    decay: 1.3,
    cost: 1.2,
    reward: 0.8
  }
];

const UI_THEMES = [
  {
    key: "sunrise",
    label: "Sunrise Storybook",
    description: "Warm cards, soft paper colors, and a cozy presentation look."
  },
  {
    key: "forest",
    label: "Forest Camp",
    description: "Calmer greens, softer edges, and a lighter outdoorsy layout feel."
  },
  {
    key: "arcade",
    label: "Arcade Neon",
    description: "High-contrast dark panels, brighter highlights, and a more game-like look."
  }
];

const STAGE_RULES = [
  { minimumDay: 1, label: "New Friend" },
  { minimumDay: 4, label: "Growing Pal" },
  { minimumDay: 8, label: "Trusted Companion" },
  { minimumDay: 12, label: "Pet Prodigy" }
];

const SHOP_ITEMS = [
  {
    id: "budget-bites",
    label: "Budget Bites",
    brand: "Paw Pantry",
    tier: "Budget",
    category: "food",
    baseCost: 5,
    summary: "Cheap dry food. Good when money is tight.",
    effects: { nutrition: 12, happiness: 1 }
  },
  {
    id: "family-feast",
    label: "Family Feast Bowl",
    brand: "Happy Trails",
    tier: "Standard",
    category: "food",
    baseCost: 10,
    summary: "Balanced meal with better mood support.",
    effects: { nutrition: 19, happiness: 5, health: 2 }
  },
  {
    id: "royal-roast",
    label: "Royal Roast Deluxe",
    brand: "Gold Paw Select",
    tier: "Premium",
    category: "food",
    baseCost: 16,
    summary: "Expensive gourmet meal with strong stat boosts.",
    effects: { nutrition: 25, happiness: 9, health: 4 }
  },
  {
    id: "rope-toy",
    label: "Rope Ring Toy",
    brand: "PlayBarn",
    tier: "Budget",
    category: "fun",
    baseCost: 4,
    summary: "Cheap toy that raises fun a little.",
    effects: { happiness: 9, energy: -3, tricksLearned: 1 }
  },
  {
    id: "puzzle-toy",
    label: "Puzzle Treat Cube",
    brand: "BrightTail",
    tier: "Standard",
    category: "fun",
    baseCost: 8,
    summary: "Better play item for smarter training.",
    effects: { happiness: 13, energy: -4, nutrition: 2, tricksLearned: 2 }
  },
  {
    id: "luxury-laser",
    label: "Luxury Laser Bundle",
    brand: "Nova Pet",
    tier: "Premium",
    category: "fun",
    baseCost: 13,
    summary: "Strong happiness boost with extra trick practice.",
    effects: { happiness: 18, energy: -5, tricksLearned: 3 }
  },
  {
    id: "soap-basic",
    label: "Bubble Wash",
    brand: "CleanPaws",
    tier: "Budget",
    category: "supplies",
    baseCost: 4,
    summary: "Simple bath soap for keeping the pet clean.",
    effects: { cleanliness: 16, happiness: 2 }
  },
  {
    id: "spa-kit",
    label: "Spa Kit",
    brand: "FreshNest",
    tier: "Premium",
    category: "supplies",
    baseCost: 9,
    summary: "Premium grooming set with better mood support.",
    effects: { cleanliness: 25, happiness: 6, health: 3 }
  },
  {
    id: "clinic-pass",
    label: "Quick Clinic Pass",
    brand: "Town Vet",
    tier: "Standard",
    category: "health",
    baseCost: 12,
    summary: "Reliable checkup for mid-level health recovery.",
    effects: { health: 14, happiness: 1 }
  },
  {
    id: "wellness-plan",
    label: "Wellness Plan",
    brand: "Premier PetCare",
    tier: "Premium",
    category: "health",
    baseCost: 22,
    summary: "Best recovery option, but it costs a lot.",
    effects: { health: 26, happiness: 4 }
  }
];

const SHIFT_TASKS = [
  {
    prompt: "A customer needs the food aisle restocked. Which job matches the request?",
    choices: ["Stack kibble bags", "Wash windows", "Charge tablets", "Fold blankets"],
    correct: "Stack kibble bags",
    success: "You restocked the food aisle quickly."
  },
  {
    prompt: "The grooming station is messy. What should you do first?",
    choices: ["Sanitize brushes", "Count cash drawer", "Decorate window", "Pack toy shelf"],
    correct: "Sanitize brushes",
    success: "You cleaned the grooming station before the next pet arrived."
  },
  {
    prompt: "A toy shipment arrived. Which task earns pay here?",
    choices: ["Sort toy boxes", "Call the vet", "Refill water bowls", "Sweep parking lot"],
    correct: "Sort toy boxes",
    success: "You sorted the toy shipment without losing stock."
  },
  {
    prompt: "The front desk line is growing. What job should you take?",
    choices: ["Check in customers", "Brush the mascot", "Mop the storage room", "Label cereal bins"],
    correct: "Check in customers",
    success: "You helped the front desk handle the rush."
  },
  {
    prompt: "The clinic room needs prep for a checkup. Choose the right task.",
    choices: ["Set out clean tools", "Assemble cat trees", "Deliver posters", "Sort coupons"],
    correct: "Set out clean tools",
    success: "You prepped the clinic room on time."
  },
  {
    prompt: "A customer wants advice on premium food. What earns the shift bonus?",
    choices: ["Recommend the deluxe meal", "Turn off the lights", "Move the fish tank", "Dust the sidewalk"],
    correct: "Recommend the deluxe meal",
    success: "Your product recommendation helped make a sale."
  },
  {
    prompt: "The cat room is low on enrichment. Which task should you do?",
    choices: ["Hang a feather teaser", "Clean the cash register", "Fold dog leashes", "Move the welcome sign"],
    correct: "Hang a feather teaser",
    success: "You refreshed the cat room with a new toy."
  },
  {
    prompt: "A puppy training class starts in two minutes. What job matters most?",
    choices: ["Set out training cones", "Refill hamster bedding", "Dust the trophy case", "Count dog biscuits"],
    correct: "Set out training cones",
    success: "You got the training course ready in time."
  },
  {
    prompt: "A delivery of cleaning supplies just arrived. What earns the shift pay here?",
    choices: ["Stock the wash station", "Paint the office door", "Check social media", "Sort business cards"],
    correct: "Stock the wash station",
    success: "You stocked the wash station before the next grooming appointment."
  },
  {
    prompt: "The fetch demo is starting. Which task helps the event run well?",
    choices: ["Hand out foam toys", "Wash the parking lot", "Count collars", "Turn off the fish light"],
    correct: "Hand out foam toys",
    success: "You kept the fetch demo moving with fresh toys."
  }
];

const SHIFT_MAX_ROUNDS = 5;
const SHIFT_TIME_LIMIT = 18;
const TOY_SHIFT_TIME_LIMIT = 12;

const ACTIONS = {
  feed: {
    label: "Feed Pet",
    cost: 8,
    category: "food",
    summary: "Raises nutrition and happiness.",
    apply(pet) {
      pet.stats.nutrition += 18;
      pet.stats.happiness += 6;
      pet.stats.cleanliness -= 2;
      return `${pet.name} enjoyed a good meal and feels more comfortable.`;
    }
  },
  play: {
    label: "Play",
    cost: 6,
    category: "fun",
    summary: "Raises happiness and tricks, but uses energy.",
    apply(pet) {
      pet.stats.happiness += 16;
      pet.stats.energy -= 8;
      pet.stats.nutrition -= 5;
      pet.tricksLearned += 1;
      return `${pet.name} had fun playing and practiced a new trick.`;
    }
  },
  rest: {
    label: "Rest",
    cost: 0,
    category: "supplies",
    summary: "Restores energy for free.",
    apply(pet) {
      pet.stats.energy += 18;
      pet.stats.nutrition -= 4;
      return `${pet.name} rested and restored energy.`;
    }
  },
  clean: {
    label: "Clean",
    cost: 4,
    category: "supplies",
    summary: "Improves cleanliness and supports health.",
    apply(pet) {
      pet.stats.cleanliness += 22;
      pet.stats.happiness += 4;
      return `${pet.name} is clean and looks refreshed.`;
    }
  },
  vet: {
    label: "Vet Visit",
    cost: 20,
    category: "health",
    summary: "Restores health, but it is expensive.",
    apply(pet) {
      pet.stats.health += 22;
      pet.stats.happiness -= 2;
      return `${pet.name} visited the vet and feels healthier.`;
    }
  },
  healthCheck: {
    label: "Health Check",
    cost: 0,
    category: "health",
    summary: "Explains the current condition without spending money.",
    apply(pet) {
      return `${pet.name}'s current condition: ${pet.mood}. Nutrition ${pet.stats.nutrition}, health ${pet.stats.health}, and energy ${pet.stats.energy}.`;
    }
  },
  openWork: {
    label: "Open Work Room",
    cost: 0,
    category: "supplies",
    summary: "Open the mini-game room to earn money through a shift.",
    apply() {
      return "The Work Room is ready. Start a shift to earn money.";
    }
  }
};

const state = {
  pets: [],
  activePetId: null,
  decodedArchive: [],
  themeKey: "sunrise",
  auth: {
    user: null
  },
  cloud: {
    status: "idle",
    lastSyncedAt: null,
    pendingTimer: null
  },
  miniGame: {
    active: false,
    mode: "quiz",
    timer: SHIFT_TIME_LIMIT,
    round: 0,
    score: 0,
    strikes: 0,
    currentTask: null,
    usedPrompts: [],
    intervalId: null
  }
};

const elements = {
  setupForm: document.querySelector("#setupForm"),
  petName: document.querySelector("#petName"),
  petType: document.querySelector("#petType"),
  petBudget: document.querySelector("#petBudget"),
  difficultySlider: document.querySelector("#difficultySlider"),
  difficultyValue: document.querySelector("#difficultyValue"),
  difficultyDescription: document.querySelector("#difficultyDescription"),
  themeSelect: document.querySelector("#themeSelect"),
  themeValue: document.querySelector("#themeValue"),
  themeDescription: document.querySelector("#themeDescription"),
  setupFeedback: document.querySelector("#setupFeedback"),
  rosterSummary: document.querySelector("#rosterSummary"),
  petRoster: document.querySelector("#petRoster"),
  petDisplay: document.querySelector("#petDisplay"),
  petIdentity: document.querySelector("#petIdentity"),
  petMoodLine: document.querySelector("#petMoodLine"),
  coachTitle: document.querySelector("#coachTitle"),
  coachText: document.querySelector("#coachText"),
  dayCount: document.querySelector("#dayCount"),
  moodValue: document.querySelector("#moodValue"),
  stageValue: document.querySelector("#stageValue"),
  budgetValue: document.querySelector("#budgetValue"),
  spentValue: document.querySelector("#spentValue"),
  badgeValue: document.querySelector("#badgeValue"),
  presentationSummary: document.querySelector("#presentationSummary"),
  difficultyBadge: document.querySelector("#difficultyBadge"),
  themeBadge: document.querySelector("#themeBadge"),
  statsGrid: document.querySelector("#statsGrid"),
  petStatsPreview: document.querySelector("#petStatsPreview"),
  actionButtons: document.querySelectorAll(".action-button"),
  actionMetaLabels: document.querySelectorAll("[data-action-meta]"),
  actionResult: document.querySelector("#actionResult"),
  shopGrid: document.querySelector("#shopGrid"),
  storeFeedback: document.querySelector("#storeFeedback"),
  costList: document.querySelector("#costList"),
  badgeList: document.querySelector("#badgeList"),
  budgetAdvice: document.querySelector("#budgetAdvice"),
  startShiftButton: document.querySelector("#startShiftButton"),
  startToyShiftButton: document.querySelector("#startToyShiftButton"),
  shiftPromptTitle: document.querySelector("#shiftPromptTitle"),
  shiftPrompt: document.querySelector("#shiftPrompt"),
  shiftChoices: document.querySelector("#shiftChoices"),
  shiftFeedback: document.querySelector("#shiftFeedback"),
  shiftTimer: document.querySelector("#shiftTimer"),
  shiftScoreLabel: document.querySelector("#shiftScoreLabel"),
  shiftScore: document.querySelector("#shiftScore"),
  shiftStrikes: document.querySelector("#shiftStrikes"),
  shiftRewardPreview: document.querySelector("#shiftRewardPreview"),
  historyFilter: document.querySelector("#historyFilter"),
  spendingBreakdown: document.querySelector("#spendingBreakdown"),
  growthBreakdown: document.querySelector("#growthBreakdown"),
  historyList: document.querySelector("#historyList"),
  saveCodeOutput: document.querySelector("#saveCodeOutput"),
  saveArchiveInput: document.querySelector("#saveArchiveInput"),
  saveSelection: document.querySelector("#saveSelection"),
  saveFeedback: document.querySelector("#saveFeedback"),
  exportSaveButton: document.querySelector("#exportSaveButton"),
  addSaveToArchiveButton: document.querySelector("#addSaveToArchiveButton"),
  parseArchiveButton: document.querySelector("#parseArchiveButton"),
  clearArchiveButton: document.querySelector("#clearArchiveButton"),
  loadSelectedSaveButton: document.querySelector("#loadSelectedSaveButton"),
  tabButtons: document.querySelectorAll(".tab-button"),
  panels: document.querySelectorAll(".panel"),
  accountPill: document.querySelector("#accountPill"),
  openAuthModalButton: document.querySelector("#openAuthModal"),
  accountMenu: document.querySelector("#accountMenu"),
  accountUsername: document.querySelector("#accountUsername"),
  cloudStatus: document.querySelector("#cloudStatus"),
  syncNowButton: document.querySelector("#syncNowButton"),
  logoutButton: document.querySelector("#logoutButton"),
  authModalBackdrop: document.querySelector("#authModalBackdrop"),
  closeAuthModalButton: document.querySelector("#closeAuthModal"),
  authForm: document.querySelector("#authForm"),
  authUsername: document.querySelector("#authUsername"),
  authPassword: document.querySelector("#authPassword"),
  authFeedback: document.querySelector("#authFeedback"),
  authSubmit: document.querySelector("#authSubmit"),
  authTabs: document.querySelectorAll(".auth-tab")
};

let authMode = "login";

function cloneDefaultPet() {
  return structuredClone(DEFAULT_PET);
}

function createPetId() {
  return `pet-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getActivePet() {
  return state.pets.find((pet) => pet.id === state.activePetId) || null;
}

function hasPets() {
  return state.pets.length > 0;
}

function setActivePet(petId) {
  if (!state.pets.some((pet) => pet.id === petId)) {
    return;
  }

  state.activePetId = petId;
  resetMiniGameState();
  saveAutosave();
  renderPet();
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeName(name) {
  return name.trim().replace(/\s+/g, " ");
}

function validateName(name) {
  if (!name) {
    return "Enter a pet name.";
  }

  if (!/^[A-Za-z0-9' -]{2,18}$/.test(name)) {
    return "Use 2-18 letters, numbers, spaces, apostrophes, or hyphens for the name.";
  }

  return "";
}

function validateBudget(value) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed)) {
    return "Starting budget must be a whole number.";
  }

  if (parsed < 25 || parsed > 500) {
    return "Starting budget must be between $25 and $500.";
  }

  return "";
}

function setActivePanel(panelId) {
  elements.tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.panel === panelId);
  });

  elements.panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === panelId);
  });
}

function addHistoryEntry(pet, message) {
  const timestamp = `Day ${pet.day}`;
  pet.history.unshift(`${timestamp}: ${message}`);
  pet.history = pet.history.slice(0, 40);
}

function titleCasePetType(type) {
  return PET_TYPE_LABELS[type] || type;
}

function getDifficultyFromSlider(value) {
  const index = Number(value);
  return DIFFICULTY_LEVELS[index] || DIFFICULTY_LEVELS[1];
}

function getDifficultyByKey(key) {
  return DIFFICULTY_LEVELS.find((difficulty) => difficulty.key === key) || DIFFICULTY_LEVELS[1];
}

function getThemeByKey(key) {
  return UI_THEMES.find((theme) => theme.key === key) || UI_THEMES[0];
}

function applyTheme(themeKey) {
  const theme = getThemeByKey(themeKey);
  state.themeKey = theme.key;
  document.body.dataset.theme = theme.key;
  elements.themeSelect.value = theme.key;
  elements.themeValue.textContent = theme.label;
  elements.themeDescription.textContent = theme.description;
  elements.themeBadge.textContent = `Style: ${theme.label}`;

  try {
    localStorage.setItem(THEME_KEY, theme.key);
  } catch (error) {
    return;
  }
}

function loadSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    applyTheme(savedTheme || "sunrise");
  } catch (error) {
    applyTheme("sunrise");
  }
}

function syncDifficultySlider(key) {
  const index = DIFFICULTY_LEVELS.findIndex((difficulty) => difficulty.key === key);
  elements.difficultySlider.value = String(index >= 0 ? index : 1);
  updateDifficultyPreview();
}

function updateDifficultyPreview() {
  const difficulty = getDifficultyFromSlider(elements.difficultySlider.value);
  elements.difficultyValue.textContent = difficulty.label;
  elements.difficultyDescription.textContent = difficulty.description;
}

function getActionCost(actionKey, pet) {
  const action = ACTIONS[actionKey];
  const difficulty = getDifficultyByKey(pet?.difficultyKey || getDifficultyFromSlider(elements.difficultySlider.value).key);

  if (action.cost === 0) {
    return 0;
  }

  return Math.round(action.cost * difficulty.cost);
}

function getShopCost(item, pet) {
  const difficulty = getDifficultyByKey(pet?.difficultyKey || getDifficultyFromSlider(elements.difficultySlider.value).key);
  return Math.round(item.baseCost * difficulty.cost);
}

function getShiftRewardPreview(miniGame, pet) {
  const difficulty = getDifficultyByKey(pet?.difficultyKey || getDifficultyFromSlider(elements.difficultySlider.value).key);
  if (miniGame.mode === "toss") {
    const base = miniGame.score * 3;
    const bonus = miniGame.score >= 15 ? 10 : miniGame.score >= 10 ? 5 : 0;
    return Math.max(0, Math.round((base + bonus) * difficulty.reward));
  }

  const base = miniGame.score * 8;
  const bonus = miniGame.score === SHIFT_MAX_ROUNDS && miniGame.strikes === 0 ? 8 : 0;
  return Math.max(0, Math.round((base + bonus) * difficulty.reward));
}

function applyStatEffects(pet, effects) {
  Object.entries(effects).forEach(([key, value]) => {
    if (key === "tricksLearned") {
      pet.tricksLearned += value;
      return;
    }

    pet.stats[key] += value;
  });
}

function getCoachData(pet) {
  if (!pet) {
    return {
      title: "First step",
      text: "Create a pet, then move to the Play Room to start caring for it."
    };
  }

  if (pet.budget <= 12) {
    return {
      title: "Funds are low",
      text: `Open the Work Room soon. ${pet.name} is low on money and more care actions may be blocked.`
    };
  }

  const sortedNeeds = Object.entries(pet.stats).sort((first, second) => first[1] - second[1]);
  const [lowestStat, lowestValue] = sortedNeeds[0];

  if (lowestStat === "nutrition") {
    return {
      title: "Next best move: Feed",
      text: `${pet.name}'s nutrition is only ${lowestValue}. Feeding raises nutrition and helps mood.`
    };
  }

  if (lowestStat === "energy") {
    return {
      title: "Next best move: Rest",
      text: `${pet.name}'s energy is only ${lowestValue}. Resting is the fastest way to recover stamina.`
    };
  }

  if (lowestStat === "cleanliness") {
    return {
      title: "Next best move: Clean",
      text: `${pet.name}'s cleanliness is only ${lowestValue}. Cleaning helps prevent health problems.`
    };
  }

  if (lowestStat === "health") {
    return {
      title: "Next best move: Vet Visit",
      text: `${pet.name}'s health is only ${lowestValue}. A vet visit is expensive, but it restores health quickly.`
    };
  }

  return {
    title: "Pet is stable",
    text: `${pet.name} is doing well. Play is a good choice if you want more happiness and tricks.`
  };
}

function getBudgetAdvice(pet) {
  if (!pet) {
    return "Create a pet to see budget advice.";
  }

  if (pet.budget <= 12) {
    return "Budget is critical. Run a work shift before expensive actions like the vet.";
  }

  if (pet.spending.health > pet.spending.fun + pet.spending.food) {
    return "Health care is your largest cost so far. Better cleaning and feeding can reduce emergency care.";
  }

  if (pet.budget >= 90) {
    return "You have a healthy budget cushion. This is a good moment to keep stats balanced and avoid waste.";
  }

  return "Your spending is balanced. Keep some reserve money for health care and use chores only when needed.";
}

function determineMood(pet) {
  const values = Object.values(pet.stats);
  const lowest = Math.min(...values);
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;

  if (pet.stats.health <= 35 || pet.stats.cleanliness <= 20) {
    return "Sick";
  }

  if (pet.stats.energy >= 82 && pet.stats.happiness >= 82) {
    return "Energetic";
  }

  if (lowest <= 30 || average < 52) {
    return "Sad";
  }

  if (average >= 72) {
    return "Happy";
  }

  return "Curious";
}

function determineStage(pet) {
  let currentStage = STAGE_RULES[0].label;
  STAGE_RULES.forEach((rule) => {
    if (pet.day >= rule.minimumDay) {
      currentStage = rule.label;
    }
  });
  return currentStage;
}

function getPetEmoji(pet) {
  const moodKey =
    pet.mood === "Happy" ? "happy" :
    pet.mood === "Energetic" ? "energetic" :
    pet.mood === "Sick" ? "sick" :
    pet.mood === "Sad" ? "sad" :
    "balanced";

  return PET_LOOKS[pet.type][moodKey];
}

function maybeUnlockBadges(pet) {
  const badgeRules = [
    {
      key: "Budget Boss",
      test: pet.budget >= 100
    },
    {
      key: "Healthy Habit",
      test: pet.stats.health >= 90 && pet.stats.cleanliness >= 90
    },
    {
      key: "Playtime Pro",
      test: pet.tricksLearned >= 4
    },
    {
      key: "Care Champion",
      test: pet.day >= 10 && pet.totalSpent >= 40
    },
    {
      key: "Shift Star",
      test: pet.shiftsCompleted >= 3
    },
    {
      key: "Perfect Employee",
      test: pet.perfectShifts >= 1
    },
    {
      key: "Brand Explorer",
      test: pet.shoppingTrips >= 5
    }
  ];

  badgeRules.forEach((rule) => {
    if (rule.test && !pet.badges.includes(rule.key)) {
      pet.badges.push(rule.key);
      addHistoryEntry(pet, `Badge earned: ${rule.key}.`);
    }
  });
}

function normalizePetState(pet) {
  if (!pet.id) {
    pet.id = createPetId();
  }

  pet.difficultyKey = getDifficultyByKey(pet.difficultyKey).key;
  pet.shiftsCompleted = Number.isFinite(Number(pet.shiftsCompleted)) ? Number(pet.shiftsCompleted) : 0;
  pet.perfectShifts = Number.isFinite(Number(pet.perfectShifts)) ? Number(pet.perfectShifts) : 0;
  pet.shoppingTrips = Number.isFinite(Number(pet.shoppingTrips)) ? Number(pet.shoppingTrips) : 0;

  Object.keys(pet.stats).forEach((key) => {
    pet.stats[key] = clamp(pet.stats[key]);
  });

  pet.mood = determineMood(pet);
  pet.stage = determineStage(pet);
  maybeUnlockBadges(pet);
}

function spendBudget(pet, amount, category) {
  pet.budget -= amount;
  pet.totalSpent += amount;
  pet.spending[category] += amount;
}

function earnBudget(pet, amount) {
  pet.budget += amount;
}

function progressTime(pet, advanceDay = true) {
  const difficulty = getDifficultyByKey(pet.difficultyKey);
  pet.actionsTaken += 1;
  pet.stats.nutrition -= Math.round(7 * difficulty.decay);
  pet.stats.energy -= Math.round(4 * difficulty.decay);
  pet.stats.cleanliness -= Math.round(5 * difficulty.decay);
  pet.stats.health -= Math.round((pet.stats.cleanliness < 35 ? 4 : 1) * difficulty.decay);
  pet.stats.happiness -= Math.round((pet.stats.nutrition < 35 ? 4 : 1) * difficulty.decay);

  if (advanceDay && pet.actionsTaken % 2 === 0) {
    pet.day += 1;
  }
}

function buildNewPet(name, type, budget, difficultyKey) {
  const pet = cloneDefaultPet();
  pet.id = createPetId();
  pet.name = name;
  pet.type = type;
  pet.budget = budget;
  pet.difficultyKey = difficultyKey;
  normalizePetState(pet);
  addHistoryEntry(pet, `${pet.name} the ${titleCasePetType(type)} was adopted with ${currency(budget)}.`);
  return pet;
}

function renderStats(pet) {
  elements.statsGrid.innerHTML = "";

  Object.entries(pet.stats).forEach(([key, value]) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = `
      <header>
        <strong>${STAT_LABELS[key]}</strong>
        <span>${value}/100</span>
      </header>
      <div class="meter-track" aria-hidden="true">
        <div class="meter-fill" style="width: ${value}%"></div>
      </div>
    `;
    elements.statsGrid.appendChild(card);
  });
}

const STAT_ICONS = {
  nutrition: "🍖",
  energy: "⚡",
  cleanliness: "🛁",
  health: "❤️",
  happiness: "😄"
};

function renderStatRings(pet) {
  if (!elements.petStatsPreview) return;
  if (!pet) {
    elements.petStatsPreview.innerHTML = "";
    return;
  }
  const r = 22;
  const circ = 2 * Math.PI * r;
  elements.petStatsPreview.innerHTML = Object.entries(pet.stats).map(([key, value]) => {
    const pct = Math.max(0, Math.min(100, value));
    const offset = circ - (pct / 100) * circ;
    const color = pct >= 60 ? "#4caf50" : pct >= 30 ? "#f5a623" : "#e53935";
    const icon = STAT_ICONS[key] || "●";
    return `<div class="stat-ring-wrap" title="${STAT_LABELS[key]}: ${pct}/100">
      <svg class="stat-ring-svg" viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r="${r}" class="stat-ring-track"/>
        <circle cx="27" cy="27" r="${r}" class="stat-ring-fill"
          style="stroke:${color};stroke-dasharray:${circ};stroke-dashoffset:${offset}"/>
      </svg>
      <span class="stat-ring-icon">${icon}</span>
      <span class="stat-ring-val">${pct}</span>
      <span class="stat-ring-label">${STAT_LABELS[key]}</span>
    </div>`;
  }).join("");
}

function renderActionMeta(pet) {
  elements.actionMetaLabels.forEach((label) => {
    const actionKey = label.dataset.actionMeta;
    const action = ACTIONS[actionKey];
    const cost = getActionCost(actionKey, pet);

    if (cost === 0) {
      label.textContent = `Free action. ${action.summary}`;
      return;
    }

    label.textContent = `${currency(cost)}. ${action.summary}`;
  });
}

function renderShop(pet) {
  elements.shopGrid.innerHTML = "";

  SHOP_ITEMS.forEach((item) => {
    const cost = getShopCost(item, pet);
    const buttonDisabled = !pet || cost > pet.budget;
    const effectText = Object.entries(item.effects)
      .map(([key, value]) => {
        if (key === "tricksLearned") {
          return `+${value} tricks`;
        }

        return `${value > 0 ? "+" : ""}${value} ${STAT_LABELS[key] || key}`;
      })
      .join(" | ");

    const card = document.createElement("article");
    card.className = "shop-card";
    card.innerHTML = `
      <div class="shop-card-top">
        <div>
          <p class="shop-brand">${item.brand}</p>
          <h3>${item.label}</h3>
        </div>
        <span class="shop-tier">${item.tier}</span>
      </div>
      <p class="shop-summary">${item.summary}</p>
      <p class="shop-effects">${effectText}</p>
      <div class="shop-buy-row">
        <strong>${currency(cost)}</strong>
        <button class="secondary-button" data-shop-id="${item.id}" ${buttonDisabled ? "disabled" : ""}>
          Buy
        </button>
      </div>
    `;
    elements.shopGrid.appendChild(card);
  });
}

function renderRoster(activePet) {
  elements.petRoster.innerHTML = "";

  if (!hasPets()) {
    elements.rosterSummary.textContent = "No pets in this save yet.";
    elements.petRoster.innerHTML = '<div class="helper-card">Add a pet above to create your roster.</div>';
    return;
  }

  elements.rosterSummary.textContent = `${state.pets.length} pet${state.pets.length === 1 ? "" : "s"} in this save.`;

  state.pets.forEach((pet) => {
    const isActive = activePet && pet.id === activePet.id;
    const card = document.createElement("article");
    card.className = `roster-card${isActive ? " active-roster-card" : ""}`;
    card.innerHTML = `
      <div>
        <p class="shop-brand">${titleCasePetType(pet.type)}</p>
        <h3>${pet.name}</h3>
      </div>
      <p class="shop-summary">Day ${pet.day} | ${pet.mood} | ${currency(pet.budget)} left</p>
      <button class="${isActive ? "primary-button" : "secondary-button"}" data-pet-switch="${pet.id}">
        ${isActive ? "Active Pet" : "Switch To Pet"}
      </button>
    `;
    elements.petRoster.appendChild(card);
  });
}

function resetMiniGameState() {
  if (state.miniGame.intervalId) {
    clearInterval(state.miniGame.intervalId);
  }

  state.miniGame = {
    active: false,
    mode: "quiz",
    timer: SHIFT_TIME_LIMIT,
    round: 0,
    score: 0,
    strikes: 0,
    currentTask: null,
    usedPrompts: [],
    intervalId: null
  };
}

function pickNextShiftTask() {
  const availableTasks = SHIFT_TASKS.filter((task) => !state.miniGame.usedPrompts.includes(task.prompt));
  const taskPool = availableTasks.length ? availableTasks : SHIFT_TASKS;
  const nextTask = taskPool[Math.floor(Math.random() * taskPool.length)];
  state.miniGame.currentTask = nextTask;
  state.miniGame.usedPrompts.push(nextTask.prompt);
}

function renderMiniGame() {
  const pet = getActivePet();
  const miniGame = state.miniGame;
  elements.shiftTimer.textContent = `${miniGame.timer}s`;
  elements.shiftScoreLabel.textContent = miniGame.mode === "toss" ? "Throws" : "Correct";
  elements.shiftScore.textContent = String(miniGame.score);
  elements.shiftStrikes.textContent = String(miniGame.strikes);
  elements.shiftRewardPreview.textContent = currency(getShiftRewardPreview(miniGame, pet));
  elements.startShiftButton.disabled = !pet || miniGame.active;
  elements.startToyShiftButton.disabled = !pet || miniGame.active;

  elements.shiftChoices.innerHTML = "";

  if (!pet) {
    elements.shiftPromptTitle.textContent = "Shift Briefing";
    elements.shiftPrompt.textContent = "Create a pet, then start a shift to earn money.";
    elements.shiftFeedback.textContent = "";
    return;
  }

  if (!miniGame.active || !miniGame.currentTask) {
    elements.shiftPromptTitle.textContent = "Shift Briefing";
    elements.shiftPrompt.textContent = "Start a quiz shift for store tasks or a toy toss shift for fast clicking.";
    return;
  }

  if (miniGame.mode === "toss") {
    elements.shiftPromptTitle.textContent = "Toy Toss Shift";
    elements.shiftPrompt.textContent = "Throw as many toys as you can before time runs out.";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button toss-button";
    button.dataset.choice = "throw-toy";
    button.textContent = "Throw Toy";
    elements.shiftChoices.appendChild(button);
    return;
  }

  elements.shiftPromptTitle.textContent = `Shift Task ${miniGame.round + 1} of ${SHIFT_MAX_ROUNDS}`;
  elements.shiftPrompt.textContent = miniGame.currentTask.prompt;

  miniGame.currentTask.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.dataset.choice = choice;
    button.textContent = choice;
    elements.shiftChoices.appendChild(button);
  });
}

function finishShiftGame(reason) {
  const pet = getActivePet();
  const miniGame = state.miniGame;

  if (!pet) {
    resetMiniGameState();
    renderMiniGame();
    return;
  }

  const reward = getShiftRewardPreview(miniGame, pet);
  if (reward > 0) {
    earnBudget(pet, reward);
  }

  pet.shiftsCompleted += 1;
  if (miniGame.mode === "quiz" && miniGame.score === SHIFT_MAX_ROUNDS && miniGame.strikes === 0) {
    pet.perfectShifts += 1;
  }

  pet.stats.energy -= 6;
  pet.stats.happiness += miniGame.mode === "toss"
    ? Math.max(2, Math.floor(miniGame.score / 2))
    : Math.max(1, miniGame.score * 2 - miniGame.strikes);
  progressTime(pet);
  normalizePetState(pet);
  addHistoryEntry(
    pet,
    miniGame.mode === "toss"
      ? `Completed a toy toss shift with ${miniGame.score} throws and earned ${currency(reward)}.`
      : `Completed a work shift with ${miniGame.score} correct answers, ${miniGame.strikes} mistakes, and earned ${currency(reward)}.`
  );

  elements.shiftFeedback.textContent =
    reason === "timeout"
      ? `Shift ended when time ran out. You still earned ${currency(reward)}.`
      : reason === "mistakes"
        ? `Shift ended early after too many mistakes. You still earned ${currency(reward)}.`
        : `Shift complete. You earned ${currency(reward)} for pet care.`;
  elements.actionResult.textContent =
    miniGame.mode === "toss"
      ? `${pet.name} gained ${currency(reward)} from toy tossing and had fun working, but still lost a little energy.`
      : `${pet.name} gained ${currency(reward)} from your shift, but lost a little energy from working.`;

  resetMiniGameState();
  saveAutosave();
  renderPet();
}

function advanceShiftTask() {
  if (state.miniGame.round >= SHIFT_MAX_ROUNDS) {
    finishShiftGame("complete");
    return;
  }

  pickNextShiftTask();
  renderMiniGame();
}

function startShiftGame() {
  if (!getActivePet()) {
    elements.shiftFeedback.textContent = "Create a pet before starting a shift.";
    return;
  }

  resetMiniGameState();
  state.miniGame.active = true;
  state.miniGame.mode = "quiz";
  state.miniGame.timer = SHIFT_TIME_LIMIT;
  elements.shiftFeedback.textContent = "Shift started. Answer quickly to maximize pay.";

  state.miniGame.intervalId = setInterval(() => {
    state.miniGame.timer -= 1;
    if (state.miniGame.timer <= 0) {
      finishShiftGame("timeout");
      return;
    }

    renderMiniGame();
  }, 1000);

  advanceShiftTask();
}

function startToyShiftGame() {
  if (!getActivePet()) {
    elements.shiftFeedback.textContent = "Create a pet before starting a shift.";
    return;
  }

  resetMiniGameState();
  state.miniGame.active = true;
  state.miniGame.mode = "toss";
  state.miniGame.timer = TOY_SHIFT_TIME_LIMIT;
  state.miniGame.currentTask = { prompt: "Throw Toy" };
  elements.shiftFeedback.textContent = "Toy toss started. Click as fast as you can to build pay.";

  state.miniGame.intervalId = setInterval(() => {
    state.miniGame.timer -= 1;
    if (state.miniGame.timer <= 0) {
      finishShiftGame("timeout");
      return;
    }

    renderMiniGame();
  }, 1000);

  renderMiniGame();
}

function chooseShiftOption(choice) {
  const miniGame = state.miniGame;
  if (!miniGame.active || !miniGame.currentTask) {
    return;
  }

  if (miniGame.mode === "toss") {
    miniGame.score += 1;
    elements.shiftFeedback.textContent = `Nice throw. Keep going while the timer is running.`;
    renderMiniGame();
    return;
  }

  if (choice === miniGame.currentTask.correct) {
    miniGame.score += 1;
    elements.shiftFeedback.textContent = miniGame.currentTask.success;
  } else {
    miniGame.strikes += 1;
    elements.shiftFeedback.textContent = `That was the wrong task. The right answer was "${miniGame.currentTask.correct}".`;
  }

  miniGame.round += 1;

  if (miniGame.strikes >= 2) {
    finishShiftGame("mistakes");
    return;
  }

  advanceShiftTask();
}

function renderCosts(pet) {
  elements.costList.innerHTML = `
    <div class="snapshot-card"><span class="snapshot-label">Food</span><strong>${currency(pet.spending.food)}</strong></div>
    <div class="snapshot-card"><span class="snapshot-label">Health Care</span><strong>${currency(pet.spending.health)}</strong></div>
    <div class="snapshot-card"><span class="snapshot-label">Toys and Fun</span><strong>${currency(pet.spending.fun)}</strong></div>
    <div class="snapshot-card"><span class="snapshot-label">Supplies</span><strong>${currency(pet.spending.supplies)}</strong></div>
  `;

  elements.budgetAdvice.textContent = getBudgetAdvice(pet);

  elements.badgeList.innerHTML = "";
  const badges = pet.badges.length ? pet.badges : ["No badges yet"];
  badges.forEach((badge) => {
    const item = document.createElement("li");
    item.textContent = badge;
    elements.badgeList.appendChild(item);
  });
}

function renderReport(pet) {
  const filterValue = elements.historyFilter.value;
  const historyToRender =
    filterValue === "all" ? pet.history : pet.history.slice(0, Number(filterValue));

  elements.spendingBreakdown.innerHTML = `
    <li>Total spent: ${currency(pet.totalSpent)}</li>
    <li>Current funds: ${currency(pet.budget)}</li>
    <li>Food and supplies: ${currency(pet.spending.food + pet.spending.supplies)}</li>
    <li>Health care: ${currency(pet.spending.health)}</li>
    <li>Activities: ${currency(pet.spending.fun)}</li>
  `;

  elements.growthBreakdown.innerHTML = `
    <li>Current stage: ${pet.stage}</li>
    <li>Mood: ${pet.mood}</li>
    <li>Tricks practiced: ${pet.tricksLearned}</li>
    <li>Badges earned: ${pet.badges.length}</li>
    <li>Days cared for: ${pet.day}</li>
    <li>Shopping trips: ${pet.shoppingTrips}</li>
    <li>Work shifts: ${pet.shiftsCompleted}</li>
  `;

  elements.historyList.innerHTML = "";
  historyToRender.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = entry;
    elements.historyList.appendChild(item);
  });
}

function renderPet() {
  const pet = getActivePet();

  if (!pet) {
    updateDifficultyPreview();
    renderRoster(null);
    elements.petDisplay.textContent = "?";
    elements.petIdentity.textContent = "Waiting for adoption";
    elements.petMoodLine.textContent = "Create a pet to begin.";
    elements.coachTitle.textContent = "First step";
    elements.coachText.textContent = "Create a pet, then move to the Play Room to start caring for it.";
    elements.dayCount.textContent = "0";
    elements.moodValue.textContent = "None";
    elements.stageValue.textContent = "None";
    elements.budgetValue.textContent = "$0";
    elements.spentValue.textContent = "$0";
    elements.badgeValue.textContent = "0";
    elements.presentationSummary.textContent = "No pet created yet";
    elements.difficultyBadge.textContent = `Difficulty: ${getDifficultyFromSlider(elements.difficultySlider.value).label}`;
    elements.themeBadge.textContent = `Style: ${getThemeByKey(state.themeKey).label}`;
    elements.statsGrid.innerHTML = "";
    renderStatRings(null);
    elements.shopGrid.innerHTML = "";
    elements.storeFeedback.textContent = "Create a pet to start shopping.";
    elements.costList.innerHTML = "";
    elements.badgeList.innerHTML = "<li>No badges yet</li>";
    elements.budgetAdvice.textContent = "Create a pet to see budget advice.";
    elements.spendingBreakdown.innerHTML = "";
    elements.growthBreakdown.innerHTML = "";
    elements.historyList.innerHTML = "";
    elements.actionButtons.forEach((button) => {
      button.disabled = true;
    });
    renderActionMeta(null);
    renderMiniGame();
    return;
  }

  elements.actionButtons.forEach((button) => {
    button.disabled = false;
  });

  const difficulty = getDifficultyByKey(pet.difficultyKey);
  const coachData = getCoachData(pet);
  syncDifficultySlider(pet.difficultyKey);
  renderRoster(pet);

  elements.petDisplay.textContent = getPetEmoji(pet);
  elements.petIdentity.textContent = `${pet.name} the ${titleCasePetType(pet.type)}`;
  elements.petMoodLine.textContent = `${pet.name} feels ${pet.mood.toLowerCase()} and is in the ${pet.stage.toLowerCase()} stage.`;
  elements.coachTitle.textContent = coachData.title;
  elements.coachText.textContent = coachData.text;
  elements.dayCount.textContent = String(pet.day);
  elements.moodValue.textContent = pet.mood;
  elements.stageValue.textContent = pet.stage;
  elements.budgetValue.textContent = currency(pet.budget);
  elements.spentValue.textContent = currency(pet.totalSpent);
  elements.badgeValue.textContent = String(pet.badges.length);
  elements.presentationSummary.textContent = `${pet.name}: ${pet.mood} mood, ${pet.stage}, ${currency(pet.budget)} left`;
  elements.difficultyBadge.textContent = `Difficulty: ${difficulty.label}`;
  elements.themeBadge.textContent = `Style: ${getThemeByKey(state.themeKey).label}`;

  if (!elements.storeFeedback.textContent.trim() || elements.storeFeedback.textContent.includes("Create a pet")) {
    elements.storeFeedback.textContent = "Market Room is ready. Compare brands before you buy.";
  }

  renderActionMeta(pet);
  renderStats(pet);
  renderStatRings(pet);
  renderShop(pet);
  renderCosts(pet);
  renderReport(pet);
  renderMiniGame();
}

function saveAutosave() {
  try {
    if (!hasPets()) {
      localStorage.removeItem(AUTOSAVE_KEY);
      return;
    }

    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({
      version: SAVE_VERSION,
      pets: state.pets,
      activePetId: state.activePetId,
      themeKey: state.themeKey
    }));
  } catch (error) {
    return;
  }
  scheduleCloudSync();
}

function loadAutosave() {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    const saveData = normalizeSaveData(parsed);
    state.pets = saveData.pets;
    state.activePetId = saveData.activePetId;
    if (parsed.themeKey) {
      applyTheme(parsed.themeKey);
    }
  } catch (error) {
    try {
      localStorage.removeItem(AUTOSAVE_KEY);
    } catch (nestedError) {
      return;
    }
  }
}

function encodeSaveCode() {
  const payload = {
    version: SAVE_VERSION,
    pets: state.pets,
    activePetId: state.activePetId,
    themeKey: state.themeKey
  };
  const serialized = JSON.stringify(payload);
  return `${SAVE_PREFIX}:${btoa(unescape(encodeURIComponent(serialized)))}`;
}

function decodeSaveCode(rawCode) {
  const code = rawCode.trim();
  if (!code) {
    throw new Error("Paste at least one save code before translating.");
  }

  if (!code.startsWith(`${SAVE_PREFIX}:`)) {
    throw new Error("Save code does not start with the required prefix.");
  }

  const encoded = code.slice(SAVE_PREFIX.length + 1);
  const decoded = decodeURIComponent(escape(atob(encoded)));
  const parsed = JSON.parse(decoded);

  if (!parsed) {
    throw new Error("Save code version is not supported.");
  }

  const saveData = normalizeSaveData(parsed);
  return {
    pets: saveData.pets,
    activePetId: saveData.activePetId,
    themeKey: getThemeByKey(parsed.themeKey).key
  };
}

function assertValidPet(pet) {
  const requiredTopLevel = ["name", "type", "budget", "totalSpent", "stats", "spending", "history", "badges"];
  requiredTopLevel.forEach((key) => {
    if (!(key in pet)) {
      throw new Error(`Imported save is missing "${key}".`);
    }
  });

  const nameError = validateName(normalizeName(pet.name));
  if (nameError) {
    throw new Error(nameError);
  }

  if (!PET_LOOKS[pet.type]) {
    throw new Error("Imported save uses an unknown pet type.");
  }

  if (!Number.isFinite(Number(pet.budget)) || Number(pet.budget) < 0) {
    throw new Error("Imported save has an invalid budget value.");
  }

  if (!Number.isFinite(Number(pet.totalSpent)) || Number(pet.totalSpent) < 0) {
    throw new Error("Imported save has an invalid total spent value.");
  }

  ["nutrition", "energy", "cleanliness", "health", "happiness"].forEach((stat) => {
    const value = Number(pet.stats[stat]);
    if (!Number.isFinite(value)) {
      throw new Error(`Imported save has an invalid ${stat} value.`);
    }
  });

  ["food", "health", "fun", "supplies"].forEach((category) => {
    const value = Number(pet.spending[category]);
    if (!Number.isFinite(value) || value < 0) {
      throw new Error(`Imported save has an invalid ${category} spending value.`);
    }
  });

  if (!Array.isArray(pet.history) || !Array.isArray(pet.badges)) {
    throw new Error("Imported save lists are not formatted correctly.");
  }
}

function normalizeSaveData(rawSave) {
  if (rawSave.version === 1 && rawSave.pet) {
    assertValidPet(rawSave.pet);
    normalizePetState(rawSave.pet);
    return {
      pets: [rawSave.pet],
      activePetId: rawSave.pet.id
    };
  }

  if (rawSave.pet && !rawSave.pets) {
    assertValidPet(rawSave.pet);
    normalizePetState(rawSave.pet);
    return {
      pets: [rawSave.pet],
      activePetId: rawSave.pet.id
    };
  }

  if (!Array.isArray(rawSave.pets) || !rawSave.pets.length) {
    throw new Error("Save does not contain any pets.");
  }

  const pets = rawSave.pets.map((pet) => {
    assertValidPet(pet);
    normalizePetState(pet);
    return pet;
  });

  const activePetId = pets.some((pet) => pet.id === rawSave.activePetId)
    ? rawSave.activePetId
    : pets[0].id;

  return { pets, activePetId };
}

function handleSetupSubmit(event) {
  event.preventDefault();

  const name = normalizeName(elements.petName.value);
  const budget = Number(elements.petBudget.value);
  const difficulty = getDifficultyFromSlider(elements.difficultySlider.value);
  const nameError = validateName(name);
  const budgetError = validateBudget(budget);

  if (nameError || budgetError) {
    elements.setupFeedback.textContent = nameError || budgetError;
    return;
  }

  const newPet = buildNewPet(name, elements.petType.value, budget, difficulty.key);
  state.pets.push(newPet);
  state.activePetId = newPet.id;
  resetMiniGameState();
  elements.setupFeedback.textContent = `${newPet.name} was added to this save on ${difficulty.label} difficulty.`;
  elements.actionResult.textContent = "Choose the active pet from the roster, then go to the Play Room.";
  elements.storeFeedback.textContent = "Market Room is ready. Compare brands before you buy.";
  // close the adopt modal after successful creation
  const adoptBackdrop = document.getElementById("adoptModalBackdrop");
  if (adoptBackdrop) {
    adoptBackdrop.classList.remove("open");
    adoptBackdrop.setAttribute("aria-hidden", "true");
  }
  saveAutosave();
  renderPet();
}

function handleAction(actionKey) {
  const pet = getActivePet();
  if (!pet) {
    elements.actionResult.textContent = "Create a pet first.";
    return;
  }
  const action = ACTIONS[actionKey];
  const actualCost = getActionCost(actionKey, pet);

  if (actionKey === "openWork") {
    setActivePanel("work");
    elements.actionResult.textContent = action.apply();
    elements.shiftFeedback.textContent = "Start a shift to earn money for food, toys, and care.";
    return;
  }

  if (actualCost > pet.budget) {
    elements.actionResult.textContent = `Not enough funds for ${action.label.toLowerCase()}. Use the Work Room or choose a lower-cost action.`;
    return;
  }

  if (actualCost > 0) {
    spendBudget(pet, actualCost, action.category);
  }

  const message = action.apply(pet);
  if (actionKey !== "healthCheck") {
    progressTime(pet);
  }
  normalizePetState(pet);
  addHistoryEntry(pet, `${action.label} used. ${message}`);
  const coachData = getCoachData(pet);
  const costLine = actualCost > 0 ? `It cost ${currency(actualCost)}.` : "It cost nothing.";
  elements.actionResult.textContent = `${message} ${costLine} ${coachData.text}`;

  // float feedback on the clicked action button
  const actionBtn = document.querySelector(`[data-action="${actionKey}"]`);
  if (actualCost > 0) floatText(actionBtn, `−${currency(actualCost)}`, "cost");
  floatText(actionBtn, action.label === "Health Check" ? "✓ Checked" : `✓ Done`, "done");
  saveAutosave();
  renderPet();
}

function handleShopPurchase(itemId) {
  const pet = getActivePet();
  if (!pet) {
    elements.storeFeedback.textContent = "Create a pet before shopping.";
    return;
  }

  const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
  if (!item) {
    return;
  }

  const cost = getShopCost(item, pet);
  if (cost > pet.budget) {
    elements.storeFeedback.textContent = `You do not have enough money for ${item.label}.`;
    return;
  }

  spendBudget(pet, cost, item.category);
  applyStatEffects(pet, item.effects);
  pet.shoppingTrips += 1;
  progressTime(pet);
  normalizePetState(pet);
  addHistoryEntry(pet, `Bought ${item.label} from ${item.brand} for ${currency(cost)}.`);

  // float feedback
  const buyBtn = document.querySelector(`[data-shop-id="${itemId}"]`);
  floatText(buyBtn, `−${currency(cost)}`, "cost");
  const topEffect = Object.entries(item.effects).filter(([k]) => k !== "tricksLearned").sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
  if (topEffect) floatText(buyBtn, `+${STAT_LABELS[topEffect[0]] || topEffect[0]}`, "boost");

  elements.storeFeedback.textContent = `${item.label} helped ${pet.name}. It cost ${currency(cost)}.`;
  elements.actionResult.textContent = `${pet.name} used ${item.label}. ${getCoachData(pet).text}`;
  saveAutosave();
  renderPet();
}

function handleExportSave() {
  if (!hasPets()) {
    elements.saveFeedback.textContent = "Create a pet before exporting a save code.";
    return;
  }

  elements.saveCodeOutput.value = encodeSaveCode();
  elements.saveFeedback.textContent = "Save code generated. Copy the line and keep it anywhere you want.";
}

function appendCurrentSaveToArchive() {
  if (!elements.saveCodeOutput.value.trim()) {
    handleExportSave();
  }

  if (!elements.saveCodeOutput.value.trim()) {
    return;
  }

  const existing = elements.saveArchiveInput.value.trim();
  elements.saveArchiveInput.value = existing
    ? `${existing}\n${elements.saveCodeOutput.value.trim()}`
    : elements.saveCodeOutput.value.trim();
  elements.saveFeedback.textContent = "Current save code added to the archive list.";
}

function parseArchive() {
  const lines = elements.saveArchiveInput.value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  state.decodedArchive = [];
  elements.saveSelection.innerHTML = "";

  if (!lines.length) {
    elements.saveSelection.innerHTML = '<option value="">No saves decoded yet</option>';
    elements.saveFeedback.textContent = "Paste at least one save code in the archive first.";
    return;
  }

  const errors = [];

  lines.forEach((line, index) => {
    try {
      const decodedSave = decodeSaveCode(line);
      const activePet = decodedSave.pets.find((pet) => pet.id === decodedSave.activePetId) || decodedSave.pets[0];
      state.decodedArchive.push({
        line,
        pets: decodedSave.pets,
        activePetId: decodedSave.activePetId,
        themeKey: decodedSave.themeKey
      });
      const option = document.createElement("option");
      option.value = String(state.decodedArchive.length - 1);
      option.textContent = `${index + 1}. ${decodedSave.pets.length} pets | Active: ${activePet.name} | Day ${activePet.day}`;
      elements.saveSelection.appendChild(option);
    } catch (error) {
      errors.push(`Line ${index + 1}: ${error.message}`);
    }
  });

  if (!state.decodedArchive.length) {
    elements.saveSelection.innerHTML = '<option value="">No valid saves found</option>';
    elements.saveFeedback.textContent = errors.join(" ");
    return;
  }

  elements.saveFeedback.textContent =
    errors.length
      ? `Decoded ${state.decodedArchive.length} save(s). ${errors.join(" ")}`
      : `Decoded ${state.decodedArchive.length} save(s) successfully.`;
}

function loadSelectedSave() {
  const selectedIndex = elements.saveSelection.value;

  if (selectedIndex === "") {
    elements.saveFeedback.textContent = "Choose a decoded save to load.";
    return;
  }

  const selected = state.decodedArchive[Number(selectedIndex)];
  state.pets = structuredClone(selected.pets);
  state.activePetId = selected.activePetId;
  resetMiniGameState();
  applyTheme(selected.themeKey || state.themeKey);
  state.pets.forEach((pet) => normalizePetState(pet));
  const activePet = getActivePet();
  addHistoryEntry(activePet, `${activePet.name}'s roster save was loaded from the archive translator.`);
  elements.actionResult.textContent = `${activePet.name} is active from the loaded roster save.`;
  elements.setupFeedback.textContent = `${state.pets.length} pets loaded from the selected save.`;
  saveAutosave();
  renderPet();
  elements.saveFeedback.textContent = "Selected save loaded successfully.";
  setActivePanel("home");
}

function clearArchive() {
  elements.saveArchiveInput.value = "";
  elements.saveSelection.innerHTML = '<option value="">No saves decoded yet</option>';
  state.decodedArchive = [];
  elements.saveFeedback.textContent = "Archive cleared.";
}

/* ── Cloud save & authentication ───────────────────────── */

function cloudAvailable() {
  return typeof window !== "undefined" && window.CloudAPI;
}

function buildSavePayload() {
  return {
    version: SAVE_VERSION,
    pets: state.pets,
    activePetId: state.activePetId,
    themeKey: state.themeKey
  };
}

function setCloudStatus(status, message) {
  state.cloud.status = status;
  if (!elements.cloudStatus) return;
  const labels = {
    idle: "",
    syncing: "Syncing…",
    synced: message || `Synced${state.cloud.lastSyncedAt ? " " + formatTimeAgo(state.cloud.lastSyncedAt) : ""}`,
    error: message || "Sync failed",
    offline: "Offline save only"
  };
  elements.cloudStatus.textContent = labels[status] || "";
  elements.cloudStatus.dataset.status = status;
}

function formatTimeAgo(date) {
  const diff = Math.max(0, Date.now() - date.getTime());
  const sec = Math.round(diff / 1000);
  if (sec < 60) return "just now";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  return `${hr} hr ago`;
}

function scheduleCloudSync() {
  if (!state.auth.user || !cloudAvailable()) return;
  if (!hasPets()) return;
  if (state.cloud.pendingTimer) {
    clearTimeout(state.cloud.pendingTimer);
  }
  state.cloud.pendingTimer = setTimeout(() => {
    state.cloud.pendingTimer = null;
    syncCloudSave();
  }, 2000);
}

async function syncCloudSave() {
  if (!state.auth.user || !cloudAvailable()) return;
  if (!hasPets()) return;
  try {
    setCloudStatus("syncing");
    await window.CloudAPI.putSave(buildSavePayload());
    state.cloud.lastSyncedAt = new Date();
    setCloudStatus("synced");
  } catch (err) {
    console.warn("Cloud sync failed:", err);
    setCloudStatus("error", err.message || "Sync failed");
  }
}

async function loadCloudSave() {
  if (!state.auth.user || !cloudAvailable()) return false;
  try {
    setCloudStatus("syncing", "Loading…");
    const data = await window.CloudAPI.getSave();
    if (!data || !data.save_data) {
      setCloudStatus("synced", "No cloud save yet");
      return false;
    }
    const saveData = normalizeSaveData(data.save_data);
    state.pets = saveData.pets;
    state.activePetId = saveData.activePetId;
    if (data.save_data.themeKey) {
      applyTheme(data.save_data.themeKey);
    }
    state.cloud.lastSyncedAt = data.updated_at ? new Date(data.updated_at) : new Date();
    setCloudStatus("synced");
    return true;
  } catch (err) {
    console.warn("Cloud load failed:", err);
    setCloudStatus("error", err.message || "Could not load cloud save");
    return false;
  }
}

function renderAccountPill() {
  if (!elements.openAuthModalButton || !elements.accountMenu) return;
  if (state.auth.user) {
    elements.openAuthModalButton.hidden = true;
    elements.accountMenu.hidden = false;
    if (elements.accountUsername) {
      elements.accountUsername.textContent = "@" + state.auth.user;
    }
  } else {
    elements.openAuthModalButton.hidden = false;
    elements.accountMenu.hidden = true;
    setCloudStatus("idle");
  }
  window.MobilePetAuth = {
    getUser: function () {
      return state.auth.user || null;
    }
  };
  window.dispatchEvent(
    new CustomEvent("mobilepet:auth", { detail: { user: state.auth.user || null } })
  );
}

function setAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  elements.authTabs.forEach((tab) => {
    const active = tab.dataset.authTab === authMode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  if (elements.authSubmit) {
    elements.authSubmit.textContent = authMode === "register" ? "Create account" : "Sign in";
  }
  if (elements.authPassword) {
    elements.authPassword.setAttribute(
      "autocomplete",
      authMode === "register" ? "new-password" : "current-password"
    );
  }
  if (elements.authFeedback) {
    elements.authFeedback.textContent = "";
  }
}

function openAuthModal() {
  if (!elements.authModalBackdrop) return;
  setAuthMode("login");
  elements.authModalBackdrop.classList.add("open");
  elements.authModalBackdrop.setAttribute("aria-hidden", "false");
  if (elements.authUsername) {
    elements.authUsername.focus();
  }
}

function closeAuthModal() {
  if (!elements.authModalBackdrop) return;
  elements.authModalBackdrop.classList.remove("open");
  elements.authModalBackdrop.setAttribute("aria-hidden", "true");
  if (elements.authForm) {
    elements.authForm.reset();
  }
  if (elements.authFeedback) {
    elements.authFeedback.textContent = "";
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!cloudAvailable()) return;
  const username = (elements.authUsername.value || "").trim();
  const password = elements.authPassword.value || "";
  if (!username || !password) {
    elements.authFeedback.textContent = "Username and password are required.";
    return;
  }
  elements.authSubmit.disabled = true;
  elements.authFeedback.textContent = "";
  try {
    const result = authMode === "register"
      ? await window.CloudAPI.register(username, password)
      : await window.CloudAPI.login(username, password);
    state.auth.user = result.username;
    renderAccountPill();
    closeAuthModal();

    // Pull cloud save. If none, push current local save up.
    const loaded = await loadCloudSave();
    if (loaded) {
      renderPet();
      try {
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(buildSavePayload()));
      } catch (_err) { /* ignore */ }
    } else if (hasPets()) {
      await syncCloudSave();
    }
  } catch (err) {
    elements.authFeedback.textContent = err.message || "Could not sign in.";
  } finally {
    elements.authSubmit.disabled = false;
  }
}

async function handleLogout() {
  if (!cloudAvailable()) return;
  try {
    await window.CloudAPI.logout();
  } catch (err) {
    console.warn("Logout failed:", err);
  }
  state.auth.user = null;
  state.cloud.lastSyncedAt = null;
  renderAccountPill();
}

async function bootstrapAuth() {
  if (!cloudAvailable()) return;
  try {
    const me = await window.CloudAPI.me();
    if (me && me.username) {
      state.auth.user = me.username;
      renderAccountPill();
      const loaded = await loadCloudSave();
      if (loaded) {
        renderPet();
      } else if (hasPets()) {
        await syncCloudSave();
      }
    } else {
      renderAccountPill();
    }
  } catch (err) {
    console.warn("Auth bootstrap failed:", err);
    renderAccountPill();
  }
}

/* ── Visual effects ────────────────────────────────────── */
function spawnRipple(btn, event) {
  const rect = btn.getBoundingClientRect();
  const x = (event.clientX ?? rect.left + rect.width / 2) - rect.left;
  const y = (event.clientY ?? rect.top + rect.height / 2) - rect.top;
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

function floatText(anchorEl, text, type = "neutral") {
  if (!anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const el = document.createElement("span");
  el.className = `float-text float-text--${type}`;
  el.textContent = text;
  el.style.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
  el.style.top = `${rect.top + window.scrollY}px`;
  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

function bindEvents() {
  elements.setupForm.addEventListener("submit", handleSetupSubmit);
  elements.difficultySlider.addEventListener("input", updateDifficultyPreview);
  elements.themeSelect.addEventListener("change", () => {
    applyTheme(elements.themeSelect.value);
    renderPet();
  });

  elements.actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      handleAction(button.dataset.action);
    });
  });

  // Global ripple on every button
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest("button");
    if (btn) spawnRipple(btn, e);
  });

  elements.shopGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-shop-id]");
    if (!button) {
      return;
    }

    handleShopPurchase(button.dataset.shopId);
  });

  elements.startShiftButton.addEventListener("click", startShiftGame);
  elements.startToyShiftButton.addEventListener("click", startToyShiftGame);
  elements.shiftChoices.addEventListener("click", (event) => {
    const button = event.target.closest("[data-choice]");
    if (!button) {
      return;
    }

    chooseShiftOption(button.dataset.choice);
  });

  elements.petRoster.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pet-switch]");
    if (!button) {
      return;
    }

    setActivePet(button.dataset.petSwitch);
  });

  elements.exportSaveButton.addEventListener("click", handleExportSave);
  elements.addSaveToArchiveButton.addEventListener("click", appendCurrentSaveToArchive);
  elements.parseArchiveButton.addEventListener("click", parseArchive);
  elements.clearArchiveButton.addEventListener("click", clearArchive);
  elements.loadSelectedSaveButton.addEventListener("click", loadSelectedSave);
  elements.historyFilter.addEventListener("change", () => {
    const pet = getActivePet();
    if (pet) {
      renderReport(pet);
    }
  });

  elements.tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActivePanel(button.dataset.panel);
    });
  });

  document.querySelectorAll(".inline-link-btn[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActivePanel(btn.dataset.goto);
    });
  });

  document.querySelectorAll(".shortcut-card[data-goto]").forEach((card) => {
    card.addEventListener("click", () => {
      setActivePanel(card.dataset.goto);
    });
  });

  const adoptBackdrop = document.getElementById("adoptModalBackdrop");
  const openAdoptBtn = document.getElementById("openAdoptModal");
  const closeAdoptBtn = document.getElementById("closeAdoptModal");

  if (openAdoptBtn && adoptBackdrop) {
    openAdoptBtn.addEventListener("click", () => {
      adoptBackdrop.classList.add("open");
      adoptBackdrop.setAttribute("aria-hidden", "false");
      document.getElementById("petName").focus();
    });
  }

  function closeAdoptModal() {
    adoptBackdrop.classList.remove("open");
    adoptBackdrop.setAttribute("aria-hidden", "true");
  }

  if (closeAdoptBtn) closeAdoptBtn.addEventListener("click", closeAdoptModal);

  if (adoptBackdrop) {
    adoptBackdrop.addEventListener("click", (e) => {
      if (e.target === adoptBackdrop) closeAdoptModal();
    });
  }

  // Auth UI
  if (elements.openAuthModalButton) {
    elements.openAuthModalButton.addEventListener("click", openAuthModal);
  }
  if (elements.closeAuthModalButton) {
    elements.closeAuthModalButton.addEventListener("click", closeAuthModal);
  }
  if (elements.authModalBackdrop) {
    elements.authModalBackdrop.addEventListener("click", (e) => {
      if (e.target === elements.authModalBackdrop) closeAuthModal();
    });
  }
  elements.authTabs.forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authTab));
  });
  if (elements.authForm) {
    elements.authForm.addEventListener("submit", handleAuthSubmit);
  }
  if (elements.logoutButton) {
    elements.logoutButton.addEventListener("click", handleLogout);
  }
  if (elements.syncNowButton) {
    elements.syncNowButton.addEventListener("click", () => syncCloudSave());
  }
}

async function initialize() {
  resetMiniGameState();
  loadSavedTheme();
  loadAutosave();
  bindEvents();
  renderPet();
  await bootstrapAuth();
}

initialize();
