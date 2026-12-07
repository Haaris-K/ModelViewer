// Fallback weapon data in case the page is opened directly via file:// without a local server
const fallbackWeapons = [
    {
        id: "buster-sword",
        name: "Buster Sword",
        game: "Final Fantasy VII",
        iconicUser: "Cloud Strife",
        model: "3D/Buster Sword.glb",
        summary: "A massive single-edged broadsword wielded by Cloud Strife and passed down from Zack Fair.",
        details: [
            "Length: Approx. 6 feet (1.8 m)",
            "Origin: Midgar / SOLDIER",
            "Notable Feature: Twin Materia slots forged near the handguard"
        ]
    },
    {
        id: "energy-sword",
        name: "Type-1 Energy Sword",
        game: "Halo",
        iconicUser: "Thel 'Vadam (The Arbiter)",
        model: "3D/Emergy Sword.glb",
        summary: "A traditional Sangheili close-quarters weapon projecting twin blades of superheated plasma.",
        details: [
            "Classification: Plasma melee weapon",
            "Origin: Sanghelios / Covenant",
            "Notable Feature: Magnetic field emitters shape ionized gas into dual edges"
        ]
    },
    {
        id: "kingdom-key",
        name: "Kingdom Key",
        game: "Kingdom Hearts",
        iconicUser: "Sora",
        model: "3D/Kingdom Key.glb",
        summary: "Sora's signature Keyblade from the Realm of Light, capable of locking and unlocking worlds.",
        details: [
            "Classification: Keyblade",
            "Origin: Destiny Islands",
            "Notable Feature: Crown-shaped teeth and silver Mickey Mouse keychain"
        ]
    },
    {
        id: "master-sword",
        name: "Master Sword",
        game: "The Legend of Zelda",
        iconicUser: "Link",
        model: "3D/Master Sword.glb",
        summary: "The sacred Blade of Evil's Bane, forged by the goddess Hylia and wielded by the chosen hero.",
        details: [
            "Classification: Sacred longsword",
            "Origin: Hyrule",
            "Notable Feature: Winged crossguard bearing the Triforce emblem"
        ]
    },
    {
        id: "monado",
        name: "The Monado",
        game: "Xenoblade Chronicles",
        iconicUser: "Shulk",
        model: "3D/Monado.glb",
        summary: "An ancient ether-manipulating blade wielded by Shulk that grants visions of the future.",
        details: [
            "Classification: Ether energy blade",
            "Origin: Bionis",
            "Notable Feature: Glowing kanji symbol core that channels Monado Arts"
        ]
    }
];

// Deterministic clash outcomes (always identical for any pair)
const fallbackClashes = {
    "buster-sword|energy-sword": {
        winner: "energy-sword",
        reason: "Superheated plasma effortlessly slices through solid steel, overwhelming the Buster Sword's heavy physical blade."
    },
    "buster-sword|kingdom-key": {
        winner: "kingdom-key",
        reason: "The Kingdom Key channels light magic and cosmic sealing power, outmatching a purely physical broadsword."
    },
    "buster-sword|master-sword": {
        winner: "master-sword",
        reason: "Forged with sacred Hylian magic, the Master Sword's enchanted edge and agility prevail over raw weight."
    },
    "buster-sword|monado": {
        winner: "monado",
        reason: "The Monado's ether blade and foresight allow its wielder to read and cleave right past heavy broadsword strikes."
    },
    "energy-sword|kingdom-key": {
        winner: "kingdom-key",
        reason: "Keyblade magic deflects energy strikes and channels light strong enough to shatter the plasma emitter."
    },
    "energy-sword|master-sword": {
        winner: "master-sword",
        reason: "Goddess-forged durability and Sword Beams let the Master Sword withstand intense plasma heat and counter from range."
    },
    "energy-sword|monado": {
        winner: "monado",
        reason: "The Monado manipulates ether energy directly, disrupting plasma containment while predicting every lunge."
    },
    "kingdom-key|master-sword": {
        winner: "master-sword",
        reason: "As the sacred Blade of Evil's Bane, the Master Sword's ancient sealing power edges out the Kingdom Key in a direct duel."
    },
    "kingdom-key|monado": {
        winner: "monado",
        reason: "With Monado Arts and visions of the future, the Monado anticipates and counters Keyblade combos before they land."
    },
    "master-sword|monado": {
        winner: "monado",
        reason: "While the Master Sword is timelessly sacred, the Monado's reality-bending ether arts give it the decisive upper hand."
    }
};

// Fallback trivia questions (2 per sword, 4 multiple-choice options each)
const fallbackTrivia = [
    {
        id: "buster-1",
        weaponId: "buster-sword",
        weaponName: "Buster Sword",
        question: "Who originally carried the Buster Sword before passing it down to Zack Fair and Cloud Strife?",
        options: ["Sephiroth", "Angeal Hewley", "Genesis Rhapsodos", "Barret Wallace"],
        correctIndex: 1
    },
    {
        id: "buster-2",
        weaponId: "buster-sword",
        weaponName: "Buster Sword",
        question: "How many Materia slots are built into the Buster Sword near its handguard?",
        options: ["One", "Two", "Four", "Six"],
        correctIndex: 1
    },
    {
        id: "energy-1",
        weaponId: "energy-sword",
        weaponName: "Type-1 Energy Sword",
        question: "Which alien species traditionally crafts and wields the Type-1 Energy Sword in Halo?",
        options: ["Jiralhanae (Brutes)", "Unggoy (Grunts)", "Sangheili (Elites)", "Kig-Yar (Jackals)"],
        correctIndex: 2
    },
    {
        id: "energy-2",
        weaponId: "energy-sword",
        weaponName: "Type-1 Energy Sword",
        question: "What forms the twin glowing blades of the Type-1 Energy Sword?",
        options: [
            "Superheated plasma shaped by magnetic emitters",
            "Enchanted crystal shards",
            "Compressed titanium alloy",
            "Liquid nitrogen beams"
        ],
        correctIndex: 0
    },
    {
        id: "kingdom-1",
        weaponId: "kingdom-key",
        weaponName: "Kingdom Key",
        question: "What character's silhouette forms the silver keychain attached to the Kingdom Key?",
        options: ["Donald Duck", "Goofy", "Mickey Mouse", "Oswald the Lucky Rabbit"],
        correctIndex: 2
    },
    {
        id: "kingdom-2",
        weaponId: "kingdom-key",
        weaponName: "Kingdom Key",
        question: "On which island does Sora first obtain the Kingdom Key?",
        options: ["Traverse Town", "Hollow Bastion", "Twilight Town", "Destiny Islands"],
        correctIndex: 3
    },
    {
        id: "master-1",
        weaponId: "master-sword",
        weaponName: "Master Sword",
        question: "What is the famous title given to the Master Sword in The Legend of Zelda?",
        options: [
            "The Blade of Evil's Bane",
            "The Sword of Seven Seas",
            "The Edge of Eternity",
            "The Dawnbreaker"
        ],
        correctIndex: 0
    },
    {
        id: "master-2",
        weaponId: "master-sword",
        weaponName: "Master Sword",
        question: "Which goddess originally forged the Goddess Sword that became the Master Sword?",
        options: ["Din", "Hylia", "Nayru", "Farore"],
        correctIndex: 1
    },
    {
        id: "monado-1",
        weaponId: "monado",
        weaponName: "The Monado",
        question: "What unique ability does wielding The Monado grant Shulk in battle?",
        options: [
            "Invisibility",
            "Visions of the future",
            "Time reversal by one day",
            "Turning enemies to stone"
        ],
        correctIndex: 1
    },
    {
        id: "monado-2",
        weaponId: "monado",
        weaponName: "The Monado",
        question: "What kind of energy does The Monado manipulate to activate Monado Arts?",
        options: ["Mako", "Ether", "Phazon", "Soulfire"],
        correctIndex: 1
    }
];

let weaponsList = fallbackWeapons;
let clashesMap = fallbackClashes;
let triviaList = fallbackTrivia;

// Load sword information from local JSON
fetch("data/weapons.json")
    .then(response => {
        if (!response.ok) throw new Error("Could not load weapons.json");
        return response.json();
    })
    .then(data => {
        weaponsList = data;
    })
    .catch(() => {
        // Silently keep fallbackWeapons when opened via file://
    });

// Load deterministic clash outcomes from local JSON
fetch("data/clashes.json")
    .then(response => {
        if (!response.ok) throw new Error("Could not load clashes.json");
        return response.json();
    })
    .then(data => {
        clashesMap = data;
    })
    .catch(() => {
        // Silently keep fallbackClashes when opened via file://
    });

// Load trivia questions from local JSON
fetch("data/trivia.json")
    .then(response => {
        if (!response.ok) throw new Error("Could not load trivia.json");
        return response.json();
    })
    .then(data => {
        triviaList = data;
    })
    .catch(() => {
        // Silently keep fallbackTrivia when opened via file://
    });

// DOM Elements
const museum = document.querySelector(".museum");
const welcomeScreen = document.getElementById("welcome-screen");
const gallery = document.getElementById("gallery");
const exhibits = document.querySelectorAll(".exhibit");
const infoPanel = document.getElementById("info-panel");
const backBtn = document.getElementById("back-btn");

const clashResultEl = document.getElementById("clash-result");
const clashResultTitleEl = document.getElementById("clash-result-title");
const clashResultReasonEl = document.getElementById("clash-result-reason");
const dismissClashBtn = document.getElementById("dismiss-clash-btn");

const weaponGameEl = document.getElementById("weapon-game");
const weaponNameEl = document.getElementById("weapon-name");
const weaponUserEl = document.getElementById("weapon-user");
const weaponSummaryEl = document.getElementById("weapon-summary");
const weaponDetailsEl = document.getElementById("weapon-details");

const compareBtn = document.getElementById("compare-btn");
const clashPicker = document.getElementById("clash-picker");
const clashOptions = document.getElementById("clash-options");

const levelHud = document.getElementById("level-hud");
const levelLabelEl = document.getElementById("level-label");
const expTextEl = document.getElementById("exp-text");
const expBarFillEl = document.getElementById("exp-bar-fill");

const triviaModal = document.getElementById("trivia-modal");
const triviaWeaponEl = document.getElementById("trivia-weapon");
const triviaQuestionEl = document.getElementById("trivia-question");
const triviaOptionsEl = document.getElementById("trivia-options");
const triviaFeedbackEl = document.getElementById("trivia-feedback");
const triviaCloseBtn = document.getElementById("trivia-close-btn");

let hasEntered = false;
let isHovered = false;
let isDragging = false;
let lastDragX = 0;
let activeExhibit = null;
let isAnimating = false;

// Level, EXP & Trivia State
const MAX_LEVEL = 4;
let playerLevel = 1;
let playerExp = 0;
let isTriviaOpen = false;
let scrollingSeconds = 0;
const answeredCorrectIds = new Set();

// Conveyor movement settings and state
const MOVE_SPEED = 45; // pixels per second (slow passive drift left to right)
let exhibitWidth = 280;
let spacing = 340;
let totalTrackWidth = 1700;
let wrapRightLimit = window.innerWidth + 30;
let bgOffsetX = 0;
let lastFrameTime = performance.now();

const exhibitStates = Array.from(exhibits).map(element => ({
    element,
    x: 0
}));

/**
 * Simple Promise timer helper for sequencing animations.
 */
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Sets initial horizontal spacing for the conveyor track based on screen width.
 */
function setupTrackLayout(resetPositions = true) {
    exhibitWidth = exhibits[0].offsetWidth || 280;
    spacing = Math.max(
        exhibitWidth + 40,
        (window.innerWidth + exhibitWidth + 60) / exhibitStates.length
    );
    totalTrackWidth = spacing * exhibitStates.length;
    wrapRightLimit = window.innerWidth + 30;

    if (resetPositions) {
        const startX = -exhibitWidth + 30;
        exhibitStates.forEach((state, index) => {
            state.x = startX + index * spacing;
            state.element.style.transform = `translateX(${state.x}px)`;
        });
    }
}

/**
 * Shifts all exhibits horizontally by deltaX and wraps seamlessly in both directions.
 */
function shiftConveyor(deltaX) {
    const wrapLeftLimit = wrapRightLimit - totalTrackWidth;

    exhibitStates.forEach(state => {
        state.x += deltaX;
        while (state.x > wrapRightLimit) {
            state.x -= totalTrackWidth;
        }
        while (state.x < wrapLeftLimit) {
            state.x += totalTrackWidth;
        }
        state.element.style.transform = `translateX(${state.x}px)`;
    });

    bgOffsetX += deltaX * 0.4;
    museum.style.backgroundPosition = `${bgOffsetX.toFixed(1)}px center`;
}

/**
 * Passively moves all exhibits slowly from left to right unless paused by hover, drag, or zoom.
 */
function updateConveyor(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    if (hasEntered && !isHovered && !isDragging && !activeExhibit && !isAnimating && !isTriviaOpen) {
        shiftConveyor(MOVE_SPEED * dt);
    }

    requestAnimationFrame(updateConveyor);
}

/**
 * Dismisses the welcome screen and reveals the museum gallery.
 */
function enterMuseum() {
    if (hasEntered) return;
    hasEntered = true;
    lastFrameTime = performance.now();
    welcomeScreen.classList.add("is-hidden");
    gallery.classList.add("is-entered");
    levelHud.classList.add("is-visible");
    updateLevelHud();
}

welcomeScreen.addEventListener("click", enterMuseum);

/**
 * Calculates a CSS transform string that places an exhibit's weapon viewer
 * at (targetX, targetY) with the given scale, based on its un-transformed conveyor position.
 */
function getExhibitTransform(exhibit, targetX, targetY, scaleAmount) {
    const state = exhibitStates.find(item => item.element === exhibit);
    const weaponViewer = exhibit.querySelector(".weapon-viewer");

    const baseWidth = exhibit.offsetWidth;
    const baseHeight = exhibit.offsetHeight;
    const baseTop = gallery.offsetHeight - baseHeight;

    const baseCenterX = state.x + baseWidth / 2;
    const baseCenterY = baseTop + baseHeight / 2;
    const baseWeaponCenterY = baseTop + weaponViewer.offsetTop + weaponViewer.offsetHeight / 2;
    const offsetY = baseWeaponCenterY - baseCenterY;

    const dx = targetX - baseCenterX;
    const dy = targetY - (baseCenterY + offsetY * scaleAmount);
    const finalX = state.x + dx;

    return `translate(${finalX}px, ${dy}px) scale(${scaleAmount})`;
}

/**
 * Calculates safe detail-view target coordinates and scale so the weapon stays in bounds.
 * When a clash result box is shown below, shifts the weapon slightly higher to leave room.
 */
function getDetailPlacement(exhibit, hasClashResult = false) {
    const weaponViewer = exhibit.querySelector(".weapon-viewer");
    const weaponWidth = weaponViewer.offsetWidth;
    const weaponHeight = weaponViewer.offsetHeight;

    const isMobile = window.innerWidth <= 820;
    const targetX = isMobile ? window.innerWidth * 0.5 : window.innerWidth * 0.28;
    const targetY = isMobile
        ? (hasClashResult ? window.innerHeight * 0.25 : window.innerHeight * 0.30)
        : (hasClashResult ? window.innerHeight * 0.40 : window.innerHeight * 0.50);

    const maxZoomWidth = isMobile ? window.innerWidth * 0.72 : window.innerWidth * 0.44;
    const maxZoomHeight = isMobile
        ? (hasClashResult ? window.innerHeight * 0.38 : window.innerHeight * 0.45)
        : (hasClashResult ? window.innerHeight * 0.62 : window.innerHeight * 0.80);
    const maxScaleCap = isMobile
        ? (hasClashResult ? 0.95 : 1.15)
        : (hasClashResult ? 1.12 : 1.35);

    const scale = Math.min(
        maxZoomWidth / weaponWidth,
        maxZoomHeight / weaponHeight,
        maxScaleCap
    );

    return { targetX, targetY, scale };
}

/**
 * Spins the 3D weapon 360+ degrees while slightly tightening the camera framing,
 * timed to run simultaneously with the CSS zoom and slide-left transition.
 */
function spinAndZoomWeapon(viewer, durationMs = 700) {
    return new Promise(resolve => {
        const startTime = performance.now();
        const startAngle = 0;
        const endAngle = 380; // Full 360 spin + 20deg hero angle
        const startRadius = 110;
        const endRadius = 100; // Keeps the entire sword inside visual bounds

        function animate(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);

            // Ease-in-out curve matching the CSS transition
            const eased = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            const angle = startAngle + (endAngle - startAngle) * eased;
            const radius = startRadius + (endRadius - startRadius) * eased;

            viewer.cameraOrbit = `${angle.toFixed(1)}deg 75deg ${radius.toFixed(1)}%`;
            if (typeof viewer.jumpCameraToGoal === "function") {
                viewer.jumpCameraToGoal();
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                resolve();
            }
        }

        requestAnimationFrame(animate);
    });
}

/**
 * Shows the clash result box below the winning weapon.
 */
function showClashResult(winnerName, loserName, reason) {
    clashResultTitleEl.textContent = `${winnerName} Wins vs. ${loserName}`;
    clashResultReasonEl.textContent = reason;
    clashResultEl.classList.add("is-visible");
}

/**
 * Dismisses the clash result box and optionally re-centers the active weapon.
 */
function dismissClashResult(recenterWeapon = true) {
    if (!clashResultEl.classList.contains("is-visible")) return;
    clashResultEl.classList.remove("is-visible");

    if (recenterWeapon && activeExhibit && !isAnimating) {
        const { targetX, targetY, scale } = getDetailPlacement(activeExhibit, false);
        activeExhibit.style.transform = getExhibitTransform(activeExhibit, targetX, targetY, scale);
    }
}

/**
 * Fills the right-side info panel with data for the selected weapon ID
 * and builds the opponent picker buttons.
 */
function populateInfoPanel(weaponId) {
    const weapon = weaponsList.find(item => item.id === weaponId);
    if (!weapon) return;

    weaponGameEl.textContent = weapon.game;
    weaponNameEl.textContent = weapon.name;
    weaponUserEl.textContent = weapon.iconicUser;
    weaponSummaryEl.textContent = weapon.summary;

    weaponDetailsEl.innerHTML = "";
    weapon.details.forEach(detail => {
        const li = document.createElement("li");
        li.textContent = detail;
        weaponDetailsEl.appendChild(li);
    });

    // Populate opponent buttons excluding the currently viewed sword
    clashPicker.hidden = true;
    clashOptions.innerHTML = "";
    weaponsList
        .filter(item => item.id !== weaponId)
        .forEach(opponent => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "clash-option-btn";
            btn.textContent = opponent.name;
            btn.addEventListener("click", () => startClash(opponent.id));
            clashOptions.appendChild(btn);
        });
}

/**
 * Handles clicking a sword: spins it while simultaneously zooming in,
 * hiding its pedestal, moving it left within screen bounds, and showing the info panel.
 */
async function selectExhibit(exhibit) {
    if (!hasEntered || activeExhibit || isAnimating || isTriviaOpen) return;
    isAnimating = true;
    isHovered = false;
    exhibit.classList.remove("is-hovered");
    levelHud.classList.remove("is-visible");

    const weaponId = exhibit.getAttribute("data-weapon");
    const weaponViewer = exhibit.querySelector(".weapon-viewer");
    const { targetX, targetY, scale } = getDetailPlacement(exhibit);

    // 1. Mark active, fade out pedestal/label and all other exhibits
    activeExhibit = exhibit;
    exhibit.classList.add("is-active", "is-zoomed", "is-zoom-animating");
    exhibits.forEach(item => {
        if (item !== exhibit) {
            item.classList.add("is-hidden");
        }
    });

    // Ensure CSS transition is applied before moving
    void exhibit.offsetWidth;

    // 2. Move & scale weapon into left-side zoomed view
    exhibit.style.transform = getExhibitTransform(exhibit, targetX, targetY, scale);

    // 3. Show info panel on the right and Back button
    populateInfoPanel(weaponId);
    infoPanel.classList.add("is-visible");
    backBtn.classList.add("is-visible");

    // 4. Run the 3D spin simultaneously with the zoom/move transition
    await spinAndZoomWeapon(weaponViewer, 700);

    // Allow user to rotate (but never zoom, thanks to disable-zoom) once transition finishes
    weaponViewer.setAttribute("camera-controls", "");
    isAnimating = false;
}

/**
 * Runs a clash animation between the active sword and a chosen opponent,
 * then zooms in on the deterministic winner and displays the reason.
 */
async function startClash(opponentId) {
    if (isAnimating || !activeExhibit) return;
    isAnimating = true;

    const currentExhibit = activeExhibit;
    const currentId = currentExhibit.getAttribute("data-weapon");
    const currentViewer = currentExhibit.querySelector(".weapon-viewer");

    const challengerExhibit = Array.from(exhibits).find(
        el => el.getAttribute("data-weapon") === opponentId
    );
    const challengerViewer = challengerExhibit.querySelector(".weapon-viewer");

    // 1. Hide UI panels and any previous clash result during the clash
    dismissClashResult(false);
    infoPanel.classList.remove("is-visible");
    backBtn.classList.remove("is-visible");
    clashPicker.hidden = true;
    currentViewer.removeAttribute("camera-controls");

    // 2. Calculate side-by-side dueling positions
    const isMobile = window.innerWidth <= 820;
    const clashY = window.innerHeight * 0.50;
    const leftX = isMobile ? window.innerWidth * 0.28 : window.innerWidth * 0.35;
    const rightX = isMobile ? window.innerWidth * 0.72 : window.innerWidth * 0.65;

    const weaponWidth = currentViewer.offsetWidth;
    const weaponHeight = currentViewer.offsetHeight;
    const clashScale = Math.min(
        (window.innerWidth * 0.32) / weaponWidth,
        (window.innerHeight * 0.66) / weaponHeight,
        isMobile ? 0.85 : 0.98
    );

    // Position challenger off to the right before fading in
    challengerExhibit.classList.remove("is-zoom-animating");
    challengerExhibit.classList.add("is-challenger", "is-zoomed");
    challengerExhibit.style.transform = getExhibitTransform(
        challengerExhibit,
        rightX + 80,
        clashY,
        clashScale
    );
    challengerViewer.cameraOrbit = "-70deg 75deg 105%";
    void challengerExhibit.offsetWidth;

    // Glide both swords into facing dueling stances
    challengerExhibit.classList.add("is-zoom-animating");
    challengerExhibit.classList.remove("is-hidden");
    currentExhibit.style.transform = getExhibitTransform(currentExhibit, leftX, clashY, clashScale);
    challengerExhibit.style.transform = getExhibitTransform(challengerExhibit, rightX, clashY, clashScale);
    currentViewer.cameraOrbit = "70deg 75deg 105%";

    await wait(650);

    // 3. Play small swinging animation at each other
    currentViewer.classList.add("swing-left");
    challengerViewer.classList.add("swing-right");

    await wait(980);

    currentViewer.classList.remove("swing-left");
    challengerViewer.classList.remove("swing-right");

    // 4. Look up deterministic clash winner & reason
    const clashKey = [currentId, opponentId].sort().join("|");
    const result = clashesMap[clashKey];
    const winnerId = result.winner;
    const loserId = winnerId === currentId ? opponentId : currentId;

    const winnerExhibit = winnerId === currentId ? currentExhibit : challengerExhibit;
    const loserExhibit = winnerId === currentId ? challengerExhibit : currentExhibit;
    const winnerViewer = winnerExhibit.querySelector(".weapon-viewer");
    const loserViewer = loserExhibit.querySelector(".weapon-viewer");
    const loserState = exhibitStates.find(item => item.element === loserExhibit);

    // 5. Fade out the losing sword and reset it back to its conveyor track spot
    loserExhibit.classList.add("is-hidden");
    loserExhibit.classList.remove("is-active", "is-challenger", "is-zoomed");
    setTimeout(() => {
        loserExhibit.classList.remove("is-zoom-animating");
        loserViewer.cameraOrbit = "0deg 75deg 110%";
        loserExhibit.style.transform = `translateX(${loserState.x}px)`;
    }, 450);

    // 6. Zoom in on the winning sword on the left (leaving room below for clash result)
    activeExhibit = winnerExhibit;
    winnerExhibit.classList.remove("is-challenger");
    winnerExhibit.classList.add("is-active", "is-zoomed", "is-zoom-animating");

    const { targetX, targetY, scale } = getDetailPlacement(winnerExhibit, true);
    winnerExhibit.style.transform = getExhibitTransform(winnerExhibit, targetX, targetY, scale);
    winnerViewer.cameraOrbit = "20deg 75deg 100%";

    // 7. Show the winning sword's info panel and the clash result box below the weapon
    const winnerWeapon = weaponsList.find(item => item.id === winnerId);
    const loserWeapon = weaponsList.find(item => item.id === loserId);
    populateInfoPanel(winnerId);
    showClashResult(
        winnerWeapon ? winnerWeapon.name : "",
        loserWeapon ? loserWeapon.name : "",
        result.reason
    );
    infoPanel.classList.add("is-visible");
    backBtn.classList.add("is-visible");

    await wait(700);

    winnerViewer.setAttribute("camera-controls", "");
    isAnimating = false;
}

/**
 * Zooms back out and restores all weapons on their pedestals.
 */
function resetMuseum() {
    if (isAnimating || !activeExhibit) return;
    isAnimating = true;

    const weaponViewer = activeExhibit.querySelector(".weapon-viewer");
    const state = exhibitStates.find(item => item.element === activeExhibit);

    // Hide info panel, clash result, clash picker, and back button
    dismissClashResult(false);
    infoPanel.classList.remove("is-visible");
    backBtn.classList.remove("is-visible");
    clashPicker.hidden = true;

    // Disable user rotation and reset camera orbit back to default overview framing
    weaponViewer.removeAttribute("camera-controls");
    weaponViewer.cameraOrbit = "0deg 75deg 110%";

    // Fade pedestal back in while returning to its conveyor spot
    activeExhibit.classList.remove("is-zoomed");
    activeExhibit.style.transform = `translateX(${state.x}px)`;

    // Show all other exhibits again
    exhibits.forEach(item => {
        item.classList.remove("is-hidden");
    });

    setTimeout(() => {
        activeExhibit.classList.remove("is-active", "is-zoom-animating");
        activeExhibit = null;
        isAnimating = false;
        lastFrameTime = performance.now();
        levelHud.classList.add("is-visible");
    }, 700);
}

/**
 * Updates the bottom-right Level display and EXP bar.
 * Level 1 requires 1 EXP, Level 2 requires 2 EXP, Level 3 requires 3 EXP; Level 4 is Max.
 */
function updateLevelHud() {
    if (playerLevel >= MAX_LEVEL) {
        levelLabelEl.textContent = `Level ${MAX_LEVEL} (MAX)`;
        expTextEl.textContent = "MAX LEVEL";
        expBarFillEl.style.width = "100%";
        expBarFillEl.classList.remove("has-pending-exp");
        return;
    }

    const neededExp = playerLevel;
    levelLabelEl.textContent = `Level ${playerLevel}`;
    expTextEl.textContent = `${playerExp} / ${neededExp} EXP`;
    expBarFillEl.style.width = `${(playerExp / neededExp) * 100}%`;
    expBarFillEl.classList.toggle("has-pending-exp", playerExp > 0);
}

/**
 * Grants 1 EXP on a correct answer and levels up if threshold is met.
 */
function awardExp() {
    if (playerLevel >= MAX_LEVEL) {
        return "Correct! You are already at Max Level.";
    }

    playerExp += 1;
    const neededExp = playerLevel;

    if (playerExp >= neededExp) {
        playerExp = 0;
        playerLevel += 1;
        updateLevelHud();

        if (playerLevel >= MAX_LEVEL) {
            return "Correct! You reached Max Level (Level 4)!";
        }
        return `Correct! Leveled up to Level ${playerLevel}!`;
    }

    updateLevelHud();
    return "Correct! +1 EXP!";
}

/**
 * Picks a random unanswered trivia question for a random sword and displays the modal.
 */
function openRandomTrivia() {
    const remaining = triviaList.filter(q => !answeredCorrectIds.has(q.id));
    if (remaining.length === 0) return;

    // Pick a random weapon among those that still have unanswered questions
    const availableWeaponIds = [...new Set(remaining.map(q => q.weaponId))];
    const randomWeaponId = availableWeaponIds[Math.floor(Math.random() * availableWeaponIds.length)];
    const weaponQuestions = remaining.filter(q => q.weaponId === randomWeaponId);
    const question = weaponQuestions[Math.floor(Math.random() * weaponQuestions.length)];

    isTriviaOpen = true;
    isHovered = false;
    isDragging = false;
    museum.classList.remove("is-dragging");
    exhibits.forEach(item => item.classList.remove("is-hovered"));

    triviaWeaponEl.textContent = `Sword Trivia • ${question.weaponName}`;
    triviaQuestionEl.textContent = question.question;
    triviaFeedbackEl.hidden = true;
    triviaCloseBtn.hidden = true;
    triviaOptionsEl.innerHTML = "";

    question.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "trivia-option-btn";
        btn.textContent = optionText;
        btn.addEventListener("click", () => handleTriviaAnswer(question, index, btn));
        triviaOptionsEl.appendChild(btn);
    });

    triviaModal.classList.add("is-visible");
}

/**
 * Evaluates the chosen trivia option; correct answers grant EXP and never repeat.
 */
function handleTriviaAnswer(question, selectedIndex, clickedBtn) {
    const optionButtons = triviaOptionsEl.querySelectorAll(".trivia-option-btn");
    optionButtons.forEach(btn => {
        btn.disabled = true;
    });

    if (selectedIndex === question.correctIndex) {
        clickedBtn.classList.add("is-correct");
        answeredCorrectIds.add(question.id);
        triviaFeedbackEl.textContent = awardExp();
    } else {
        clickedBtn.classList.add("is-wrong");
        triviaFeedbackEl.textContent = "Incorrect! You may encounter this question again later.";
    }

    triviaFeedbackEl.hidden = false;
    triviaCloseBtn.hidden = false;
}

triviaCloseBtn.addEventListener("click", () => {
    triviaModal.classList.remove("is-visible");
    isTriviaOpen = false;
    lastFrameTime = performance.now();
});

// Every 60 seconds spent on the scrolling screen, roll 1-100; 80+ triggers trivia
setInterval(() => {
    if (!hasEntered || activeExhibit || isAnimating || isTriviaOpen) return;

    scrollingSeconds += 1;
    if (scrollingSeconds < 60) return;

    scrollingSeconds = 0;
    const roll = Math.floor(Math.random() * 100) + 1;
    if (roll >= 50) {
        openRandomTrivia();
    }
}, 1000);

// Dismiss clash result box button listener
dismissClashBtn.addEventListener("click", () => dismissClashResult(true));

// Toggle opponent picker when clicking the Clash button
compareBtn.addEventListener("click", () => {
    clashPicker.hidden = !clashPicker.hidden;
});

// Attach hover and click listeners to each sword
exhibits.forEach(exhibit => {
    const weaponViewer = exhibit.querySelector(".weapon-viewer");

    weaponViewer.addEventListener("mouseenter", () => {
        if (!hasEntered || activeExhibit || isAnimating || isDragging || isTriviaOpen) return;
        isHovered = true;
        exhibit.classList.add("is-hovered");
    });

    weaponViewer.addEventListener("mouseleave", () => {
        isHovered = false;
        exhibit.classList.remove("is-hovered");
    });

    weaponViewer.addEventListener("click", () => selectExhibit(exhibit));
});

// Back button listener
backBtn.addEventListener("click", resetMuseum);

// Click-and-drag anywhere non-interactable on the scrolling screen to scroll backward/forward
museum.addEventListener("pointerdown", e => {
    if (!hasEntered || activeExhibit || isAnimating || isTriviaOpen) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest(".weapon-viewer, button, .info-panel, .clash-result, .welcome-screen, .level-hud, .trivia-modal")) {
        return;
    }

    isDragging = true;
    lastDragX = e.clientX;
    museum.classList.add("is-dragging");
    e.preventDefault();
});

window.addEventListener("pointermove", e => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastDragX;
    lastDragX = e.clientX;
    shiftConveyor(deltaX);
});

function stopDragging() {
    if (!isDragging) return;
    isDragging = false;
    museum.classList.remove("is-dragging");
    lastFrameTime = performance.now();
}

window.addEventListener("pointerup", stopDragging);
window.addEventListener("pointercancel", stopDragging);

// Recalculate track bounds on window resize when in gallery mode
window.addEventListener("resize", () => {
    if (!activeExhibit && !isAnimating) {
        setupTrackLayout(true);
    }
});

// Initialize conveyor positions and start animation loop
setupTrackLayout(true);
requestAnimationFrame(updateConveyor);
