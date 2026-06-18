const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;

const scoreText = document.getElementById("score");
const heartsText = document.getElementById("hearts");
const levelText = document.getElementById("level");

const screen = document.getElementById("screen");
const screenTitle = document.getElementById("screenTitle");
const screenText = document.getElementById("screenText");
const restartBtn = document.getElementById("restartBtn");

const keys = {};

document.addEventListener("keydown", (e) => {
  if (
    e.code === "ArrowUp" ||
    e.code === "ArrowDown" ||
    e.code === "ArrowLeft" ||
    e.code === "ArrowRight" ||
    e.code === "Space"
  ) {
    e.preventDefault();
  }

  keys[e.key.toLowerCase()] = true;

  if (e.code === "Space") {
    keys.space = true;
  }
});

document.addEventListener("keyup", (e) => {
  if (
    e.code === "ArrowUp" ||
    e.code === "ArrowDown" ||
    e.code === "ArrowLeft" ||
    e.code === "ArrowRight" ||
    e.code === "Space"
  ) {
    e.preventDefault();
  }

  keys[e.key.toLowerCase()] = false;

  if (e.code === "Space") {
    keys.space = false;
  }
});

restartBtn.addEventListener("click", restartGame);

const gravity = 0.75;
const POWER_TIME = 11 * 60;

let gameOver = false;
let victory = false;
let playerDead = false;

let cameraX = 0;
let score = 0;
let lives = 3;
let level = 1;

let trophiesCollected = 0;
let totalTrophies = 3;

let tempMessage = "";
let tempMessageTimer = 0;

const world = {
  width: 5800,
  height: canvas.height
};

const player = {
  x: 80,
  y: 300,
  width: 40,
  height: 68,
  normalHeight: 68,
  crouchHeight: 42,
  vx: 0,
  vy: 0,
  speed: 5,
  jumpPower: 15,
  onGround: false,
  crouching: false,
  facing: 1,
  invincible: 0,
  animation: 0,
  powerTimer: 0,
  kickCooldown: 0
};

let platforms = [];
let coins = [];
let powerBoxes = [];
let boots = [];
let kickedBalls = [];
let enemies = [];
let spikes = [];
let lava = [];
let trophies = [];
let flag = {};
let movingPlatforms = [];
let springPads = [];

function createLevel() {
  if (level === 1) {
    createLevelOne();
  } else {
    createLevelTwo();
  }
}

function createLevelOne() {
  world.width = 5800;
  totalTrophies = 3;
  trophiesCollected = 0;

  platforms = [
    { x: 0, y: 455, width: 520, height: 65, type: "solid" },
    { x: 650, y: 430, width: 230, height: 45, type: "solid" },
    { x: 1010, y: 390, width: 210, height: 35, type: "solid" },
    { x: 1350, y: 455, width: 330, height: 65, type: "solid" },

    { x: 1840, y: 405, width: 260, height: 45, type: "solid" },
    { x: 2260, y: 350, width: 230, height: 40, type: "solid" },
    { x: 2680, y: 455, width: 380, height: 65, type: "solid" },

    { x: 3220, y: 410, width: 260, height: 45, type: "solid" },
    { x: 3650, y: 360, width: 240, height: 40, type: "solid" },
    { x: 4050, y: 455, width: 380, height: 65, type: "solid" },

    { x: 4620, y: 400, width: 270, height: 45, type: "solid" },
    { x: 5050, y: 345, width: 230, height: 40, type: "solid" },
    { x: 5450, y: 440, width: 320, height: 80, type: "solid" },

    { x: 420, y: 300, width: 170, height: 25, type: "oneWay" },
    { x: 900, y: 260, width: 150, height: 25, type: "oneWay" },
    { x: 1260, y: 285, width: 150, height: 25, type: "oneWay" },
    { x: 1720, y: 250, width: 160, height: 25, type: "oneWay" },
    { x: 2140, y: 270, width: 150, height: 25, type: "oneWay" },
    { x: 2560, y: 285, width: 150, height: 25, type: "oneWay" },
    { x: 3100, y: 255, width: 160, height: 25, type: "oneWay" },
    { x: 3520, y: 285, width: 150, height: 25, type: "oneWay" },
    { x: 3960, y: 250, width: 160, height: 25, type: "oneWay" },
    { x: 4480, y: 285, width: 150, height: 25, type: "oneWay" },
    { x: 4920, y: 250, width: 160, height: 25, type: "oneWay" }
  ];

  movingPlatforms = [
    {
      x: 1220,
      y: 335,
      width: 140,
      height: 25,
      type: "oneWay",
      minX: 1220,
      maxX: 1510,
      speed: 1.4
    },
    {
      x: 2880,
      y: 310,
      width: 145,
      height: 25,
      type: "oneWay",
      minX: 2880,
      maxX: 3210,
      speed: 1.7
    },
    {
      x: 4300,
      y: 320,
      width: 150,
      height: 25,
      type: "oneWay",
      minX: 4300,
      maxX: 4620,
      speed: 1.6
    }
  ];

  springPads = [
    { x: 560, y: 430, width: 42, height: 18 },
    { x: 1735, y: 385, width: 42, height: 18 },
    { x: 3090, y: 430, width: 42, height: 18 },
    { x: 4900, y: 375, width: 42, height: 18 }
  ];

  coins = [
    { x: 160, y: 385, collected: false },
    { x: 280, y: 385, collected: false },
    { x: 450, y: 250, collected: false },
    { x: 530, y: 250, collected: false },
    { x: 700, y: 360, collected: false },
    { x: 820, y: 360, collected: false },
    { x: 930, y: 210, collected: false },
    { x: 1040, y: 320, collected: false },
    { x: 1160, y: 320, collected: false },
    { x: 1320, y: 235, collected: false },
    { x: 1460, y: 385, collected: false },
    { x: 1600, y: 385, collected: false },

    { x: 1760, y: 200, collected: false },
    { x: 1900, y: 335, collected: false },
    { x: 2040, y: 335, collected: false },
    { x: 2180, y: 220, collected: false },
    { x: 2350, y: 280, collected: false },
    { x: 2460, y: 280, collected: false },
    { x: 2600, y: 235, collected: false },
    { x: 2760, y: 385, collected: false },
    { x: 2920, y: 255, collected: false },

    { x: 3150, y: 205, collected: false },
    { x: 3300, y: 340, collected: false },
    { x: 3440, y: 340, collected: false },
    { x: 3560, y: 235, collected: false },
    { x: 3740, y: 295, collected: false },
    { x: 3860, y: 295, collected: false },
    { x: 4000, y: 200, collected: false },
    { x: 4160, y: 385, collected: false },
    { x: 4360, y: 270, collected: false },

    { x: 4520, y: 235, collected: false },
    { x: 4680, y: 330, collected: false },
    { x: 4820, y: 330, collected: false },
    { x: 4960, y: 200, collected: false },
    { x: 5120, y: 280, collected: false },
    { x: 5240, y: 280, collected: false },
    { x: 5520, y: 370, collected: false },
    { x: 5640, y: 370, collected: false }
  ];

  powerBoxes = [
    { x: 920, y: 180, width: 42, height: 42, used: false },
    { x: 2920, y: 205, width: 42, height: 42, used: false },
    { x: 4960, y: 170, width: 42, height: 42, used: false }
  ];

  boots = [];
  kickedBalls = [];

  enemies = [
    createEnemy("zagueiro", 720, 375, 650, 860, 2.2),
    createEnemy("goleiro", 1450, 410, 1370, 1660, 2.5),
    createEnemy("zagueiro", 1960, 360, 1850, 2080, 2.8),
    createEnemy("capitao", 2360, 305, 2260, 2480, 3),
    createEnemy("zagueiro", 2820, 410, 2700, 3030, 3),
    createEnemy("goleiro", 3350, 365, 3230, 3470, 2.9),
    createEnemy("capitao", 3750, 315, 3660, 3880, 3.2),
    createEnemy("zagueiro", 4720, 355, 4640, 4880, 3),
    createEnemy("goleiro", 5550, 395, 5470, 5730, 3.3)
  ];

  spikes = [
    { x: 530, y: 430, width: 45, height: 25 },
    { x: 610, y: 430, width: 45, height: 25 },
    { x: 900, y: 445, width: 45, height: 25 },
    { x: 960, y: 445, width: 45, height: 25 },
    { x: 1250, y: 445, width: 45, height: 25 },
    { x: 1690, y: 445, width: 45, height: 25 },
    { x: 1800, y: 445, width: 45, height: 25 },
    { x: 2140, y: 445, width: 45, height: 25 },
    { x: 2530, y: 445, width: 45, height: 25 },
    { x: 2610, y: 445, width: 45, height: 25 },
    { x: 3100, y: 445, width: 45, height: 25 },
    { x: 3160, y: 445, width: 45, height: 25 },
    { x: 3500, y: 445, width: 45, height: 25 },
    { x: 3910, y: 445, width: 45, height: 25 },
    { x: 3980, y: 445, width: 45, height: 25 },
    { x: 4440, y: 445, width: 45, height: 25 },
    { x: 4900, y: 445, width: 45, height: 25 },
    { x: 5330, y: 445, width: 45, height: 25 }
  ];

  lava = [
    { x: 520, y: 495, width: 130, height: 25 },
    { x: 880, y: 495, width: 130, height: 25 },
    { x: 1220, y: 495, width: 130, height: 25 },
    { x: 1680, y: 495, width: 160, height: 25 },
    { x: 2100, y: 495, width: 160, height: 25 },
    { x: 2490, y: 495, width: 190, height: 25 },
    { x: 3060, y: 495, width: 160, height: 25 },
    { x: 3480, y: 495, width: 170, height: 25 },
    { x: 3890, y: 495, width: 160, height: 25 },
    { x: 4430, y: 495, width: 190, height: 25 },
    { x: 4890, y: 495, width: 160, height: 25 },
    { x: 5280, y: 495, width: 170, height: 25 }
  ];

  trophies = [
    { x: 935, y: 205, collected: false },
    { x: 3150, y: 205, collected: false },
    { x: 5130, y: 280, collected: false }
  ];

  flag = {
    x: 5650,
    y: 310,
    width: 50,
    height: 130
  };
}

function createLevelTwo() {
  world.width = 6200;
  totalTrophies = 4;
  trophiesCollected = 0;

  platforms = [
    { x: 0, y: 455, width: 500, height: 65, type: "solid" },
    { x: 620, y: 420, width: 240, height: 35, type: "solid" },
    { x: 980, y: 370, width: 220, height: 35, type: "solid" },
    { x: 1350, y: 440, width: 340, height: 65, type: "solid" },
    { x: 1900, y: 390, width: 260, height: 35, type: "solid" },
    { x: 2350, y: 340, width: 210, height: 35, type: "solid" },
    { x: 2780, y: 430, width: 330, height: 65, type: "solid" },
    { x: 3300, y: 380, width: 260, height: 35, type: "solid" },
    { x: 3720, y: 320, width: 240, height: 35, type: "solid" },
    { x: 4200, y: 450, width: 430, height: 70, type: "solid" },
    { x: 4820, y: 390, width: 280, height: 35, type: "solid" },
    { x: 5350, y: 440, width: 780, height: 80, type: "solid" },

    { x: 760, y: 285, width: 150, height: 25, type: "oneWay" },
    { x: 1600, y: 265, width: 160, height: 25, type: "oneWay" },
    { x: 3000, y: 255, width: 160, height: 25, type: "oneWay" },
    { x: 4520, y: 275, width: 180, height: 25, type: "oneWay" }
  ];

  movingPlatforms = [
    {
      x: 1200,
      y: 310,
      width: 140,
      height: 25,
      type: "oneWay",
      minX: 1200,
      maxX: 1520,
      speed: 1.6
    },
    {
      x: 3980,
      y: 260,
      width: 150,
      height: 25,
      type: "oneWay",
      minX: 3980,
      maxX: 4320,
      speed: 1.8
    }
  ];

  springPads = [
    { x: 560, y: 430, width: 42, height: 18 },
    { x: 2200, y: 430, width: 42, height: 18 },
    { x: 4630, y: 430, width: 42, height: 18 }
  ];

  coins = [
    { x: 130, y: 385, collected: false },
    { x: 260, y: 385, collected: false },
    { x: 690, y: 350, collected: false },
    { x: 800, y: 230, collected: false },
    { x: 1050, y: 300, collected: false },
    { x: 1460, y: 370, collected: false },
    { x: 1650, y: 215, collected: false },
    { x: 1980, y: 320, collected: false },
    { x: 2440, y: 270, collected: false },
    { x: 2880, y: 360, collected: false },
    { x: 3050, y: 210, collected: false },
    { x: 3400, y: 310, collected: false },
    { x: 3810, y: 250, collected: false },
    { x: 4310, y: 380, collected: false },
    { x: 4580, y: 225, collected: false },
    { x: 4910, y: 320, collected: false },
    { x: 5460, y: 370, collected: false },
    { x: 5630, y: 370, collected: false },
    { x: 5820, y: 370, collected: false }
  ];

  powerBoxes = [
    { x: 780, y: 180, width: 42, height: 42, used: false },
    { x: 3060, y: 170, width: 42, height: 42, used: false },
    { x: 5600, y: 275, width: 42, height: 42, used: false }
  ];

  boots = [];
  kickedBalls = [];

  enemies = [
    createEnemy("zagueiro", 700, 375, 630, 850, 2.4),
    createEnemy("goleiro", 1480, 395, 1370, 1660, 2.7),
    createEnemy("capitao", 2400, 295, 2350, 2540, 3),
    createEnemy("zagueiro", 2900, 385, 2800, 3070, 3),
    createEnemy("goleiro", 3420, 335, 3320, 3550, 3),
    createEnemy("capitao", 4900, 345, 4820, 5100, 3.3),
    createEnemy("zagueiro", 5750, 395, 5420, 6060, 3.5)
  ];

  spikes = [
    { x: 520, y: 430, width: 45, height: 25 },
    { x: 890, y: 445, width: 45, height: 25 },
    { x: 1230, y: 445, width: 45, height: 25 },
    { x: 1740, y: 445, width: 45, height: 25 },
    { x: 2190, y: 445, width: 45, height: 25 },
    { x: 2630, y: 445, width: 45, height: 25 },
    { x: 3150, y: 445, width: 45, height: 25 },
    { x: 3650, y: 445, width: 45, height: 25 },
    { x: 4700, y: 445, width: 45, height: 25 },
    { x: 5200, y: 445, width: 45, height: 25 }
  ];

  lava = [
    { x: 500, y: 495, width: 120, height: 25 },
    { x: 860, y: 495, width: 120, height: 25 },
    { x: 1690, y: 495, width: 210, height: 25 },
    { x: 2160, y: 495, width: 190, height: 25 },
    { x: 2550, y: 495, width: 230, height: 25 },
    { x: 3120, y: 495, width: 180, height: 25 },
    { x: 3960, y: 495, width: 240, height: 25 },
    { x: 4630, y: 495, width: 190, height: 25 },
    { x: 5100, y: 495, width: 250, height: 25 }
  ];

  trophies = [
    { x: 820, y: 230, collected: false },
    { x: 2440, y: 285, collected: false },
    { x: 3820, y: 245, collected: false },
    { x: 5880, y: 365, collected: false }
  ];

  flag = {
    x: 6050,
    y: 310,
    width: 50,
    height: 130
  };
}

function createEnemy(type, x, y, minX, maxX, vx) {
  return {
    type,
    x,
    y,
    width: 48,
    height: 46,
    vx,
    minX,
    maxX,
    hp: 3,
    maxHp: 3,
    alive: true,
    hurtTimer: 0
  };
}

function restartGame() {
  gameOver = false;
  victory = false;
  playerDead = false;

  screen.classList.add("hidden");

  score = 0;
  lives = 3;
  level = 1;
  cameraX = 0;
  trophiesCollected = 0;
  tempMessage = "";
  tempMessageTimer = 0;

  resetPlayer();
  createLevel();
  updateHud();
  gameLoop();
}

function resetPlayer() {
  player.x = 80;
  player.y = 300;
  player.vx = 0;
  player.vy = 0;
  player.height = player.normalHeight;
  player.crouching = false;
  player.invincible = 0;
  player.powerTimer = 0;
  player.kickCooldown = 0;
}

function goToNextLevel() {
  level = 2;
  cameraX = 0;
  trophiesCollected = 0;
  tempMessage = "";
  tempMessageTimer = 0;

  resetPlayer();
  createLevel();
  updateHud();
  showTemporaryMessage("FASE 2: Estádio Noturno!");
}

function updateHud() {
  scoreText.textContent = score;
  levelText.textContent = level;

  if (lives === 3) heartsText.textContent = "❤️❤️❤️";
  else if (lives === 2) heartsText.textContent = "❤️❤️🖤";
  else if (lives === 1) heartsText.textContent = "❤️🖤🖤";
  else heartsText.textContent = "🖤🖤🖤";
}

function showScreen(title, text) {
  screenTitle.textContent = title;
  screenText.textContent = text;
  screen.classList.remove("hidden");
}

function rectsCollide(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function showTemporaryMessage(text) {
  tempMessage = text;
  tempMessageTimer = 120;
}

function handleInput() {
  if (playerDead) return;

  const oldBottom = player.y + player.height;

  player.vx = 0;
  player.crouching = false;
  player.height = player.normalHeight;
  player.y = oldBottom - player.height;

  if ((keys.s || keys.arrowdown) && player.onGround) {
    player.crouching = true;
    player.height = player.crouchHeight;
    player.y = oldBottom - player.height;
    player.vx = 0;
    return;
  }

  if (keys.a || keys.arrowleft) {
    player.vx = -player.speed;
    player.facing = -1;
  }

  if (keys.d || keys.arrowright) {
    player.vx = player.speed;
    player.facing = 1;
  }

  if ((keys.w || keys.arrowup || keys.space) && player.onGround) {
    player.vy = -player.jumpPower;
    player.onGround = false;
  }

  if (keys.e) {
    kickBall();
  }
}

function kickBall() {
  if (player.powerTimer <= 0) return;
  if (player.kickCooldown > 0) return;

  kickedBalls.push({
    x: player.facing === 1 ? player.x + player.width + 4 : player.x - 28,
    y: player.y + player.height / 2 + 6,
    width: 24,
    height: 24,
    vx: player.facing * 10,
    vy: -1,
    gravity: 0.12,
    bounce: 0.55,
    life: 160
  });

  player.kickCooldown = 22;
}

function updateMovingPlatforms() {
  for (let platform of movingPlatforms) {
    platform.x += platform.speed;

    if (platform.x < platform.minX || platform.x > platform.maxX) {
      platform.speed *= -1;
    }
  }
}

function getAllPlatforms() {
  return [...platforms, ...movingPlatforms];
}

function updatePlayer() {
  if (playerDead) return;

  handleInput();

  const previousX = player.x;
  const previousY = player.y;

  player.x += player.vx;

  if (player.x < 0) player.x = 0;

  if (player.x + player.width > world.width) {
    player.x = world.width - player.width;
  }

  for (let platform of getAllPlatforms()) {
    if (platform.type === "oneWay") continue;

    if (rectsCollide(player, platform)) {
      if (player.vx > 0) player.x = platform.x - player.width;
      else if (player.vx < 0) player.x = platform.x + platform.width;
    }
  }

  for (let box of powerBoxes) {
    if (rectsCollide(player, box)) {
      if (player.vx > 0 && previousX + player.width <= box.x) {
        player.x = box.x - player.width;
      } else if (player.vx < 0 && previousX >= box.x + box.width) {
        player.x = box.x + box.width;
      }
    }
  }

  player.vy += gravity;
  player.y += player.vy;
  player.onGround = false;

  for (let platform of getAllPlatforms()) {
    if (rectsCollide(player, platform)) {
      const previousBottom = previousY + player.height;

      if (platform.type === "oneWay") {
        if (player.vy >= 0 && previousBottom <= platform.y + 8) {
          player.y = platform.y - player.height;
          player.vy = 0;
          player.onGround = true;

          if (movingPlatforms.includes(platform)) {
            player.x += platform.speed;
          }
        }

        continue;
      }

      const previousTop = previousY;

      if (player.vy >= 0 && previousBottom <= platform.y) {
        player.y = platform.y - player.height;
        player.vy = 0;
        player.onGround = true;
      } else if (player.vy < 0 && previousTop >= platform.y + platform.height) {
        player.y = platform.y + platform.height;
        player.vy = 0;
      } else {
        if (previousX + player.width <= platform.x) {
          player.x = platform.x - player.width;
        } else if (previousX >= platform.x + platform.width) {
          player.x = platform.x + platform.width;
        }
      }
    }
  }

  for (let box of powerBoxes) {
    if (rectsCollide(player, box)) {
      const previousBottom = previousY + player.height;
      const previousTop = previousY;

      if (player.vy >= 0 && previousBottom <= box.y) {
        player.y = box.y - player.height;
        player.vy = 0;
        player.onGround = true;
      } else if (player.vy < 0 && previousTop >= box.y + box.height) {
        player.y = box.y + box.height;
        player.vy = 0;
        hitPowerBox(box);
      }
    }
  }

  checkSpringPads();

  if (player.y > canvas.height + 100) {
    hurtPlayer("fall");
  }

  if (player.invincible > 0) player.invincible--;
  if (player.kickCooldown > 0) player.kickCooldown--;

  if (player.powerTimer > 0) {
    player.powerTimer--;

    if (player.powerTimer === 0) {
      showTemporaryMessage("A chuteira especial acabou!");
    }
  }

  if (player.vx !== 0) player.animation += 0.25;
  else player.animation = 0;
}

function checkSpringPads() {
  for (let pad of springPads) {
    if (rectsCollide(player, pad) && player.vy >= 0) {
      player.y = pad.y - player.height;
      player.vy = -21;
      player.onGround = false;
      score += 5;
      showTemporaryMessage("Super pulo!");
    }
  }
}

function hitPowerBox(box) {
  if (box.used) return;

  box.used = true;
  score += 25;

  boots.push({
    x: box.x + 7,
    y: box.y - 34,
    width: 28,
    height: 28,
    vy: -2,
    startY: box.y - 34,
    collected: false
  });

  showTemporaryMessage("Uma chuteira saiu da caixa!");
}

function updateBoots() {
  for (let boot of boots) {
    if (boot.collected) continue;

    boot.y += boot.vy;

    if (boot.y < boot.startY - 25) boot.vy = 1.2;

    if (boot.y > boot.startY) {
      boot.y = boot.startY;
      boot.vy = 0;
    }

    if (rectsCollide(player, boot)) {
      boot.collected = true;
      player.powerTimer = POWER_TIME;
      score += 100;
      showTemporaryMessage("Chuteira especial ativada por 11 segundos!");
    }
  }
}

function updateKickedBalls() {
  for (let ball of kickedBalls) {
    ball.x += ball.vx;
    ball.vy += ball.gravity;
    ball.y += ball.vy;
    ball.life--;

    for (let platform of getAllPlatforms()) {
      if (rectsCollide(ball, platform)) {
        if (ball.vy > 0 && ball.y + ball.height - ball.vy <= platform.y) {
          ball.y = platform.y - ball.height;
          ball.vy = -Math.abs(ball.vy) * ball.bounce;
        }
      }
    }

    for (let enemy of enemies) {
      if (!enemy.alive) continue;

      if (rectsCollide(ball, enemy)) {
        damageEnemy(enemy);
        ball.life = 0;
        break;
      }
    }
  }

  kickedBalls = kickedBalls.filter((ball) => {
    return (
      ball.life > 0 &&
      ball.x > cameraX - 200 &&
      ball.x < cameraX + canvas.width + 250 &&
      ball.y < canvas.height + 100
    );
  });
}

function damageEnemy(enemy) {
  enemy.hp--;
  enemy.hurtTimer = 20;
  score += 30;

  if (enemy.hp <= 0) {
    enemy.alive = false;
    score += 120;
  }
}

function updateEnemies() {
  if (playerDead) return;

  for (let enemy of enemies) {
    if (!enemy.alive) continue;

    enemy.x += enemy.vx;

    if (enemy.x < enemy.minX || enemy.x > enemy.maxX) {
      enemy.vx *= -1;
    }

    if (enemy.hurtTimer > 0) {
      enemy.hurtTimer--;
    }

    if (rectsCollide(player, enemy)) {
      if (player.vy > 0 && player.y + player.height - player.vy < enemy.y + 15) {
        damageEnemy(enemy);
        player.vy = -11;
      } else {
        hurtPlayer("enemy");
      }
    }
  }
}

function collectItems() {
  if (playerDead) return;

  for (let coin of coins) {
    if (!coin.collected) {
      const box = { x: coin.x, y: coin.y, width: 28, height: 28 };

      if (rectsCollide(player, box)) {
        coin.collected = true;
        score += 10;
      }
    }
  }

  for (let trophy of trophies) {
    if (!trophy.collected) {
      const box = { x: trophy.x, y: trophy.y, width: 35, height: 35 };

      if (rectsCollide(player, box)) {
        trophy.collected = true;
        trophiesCollected++;
        score += 150;
      }
    }
  }
}

function checkObstacles() {
  if (playerDead) return;

  for (let spike of spikes) {
    if (rectsCollide(player, spike)) {
      hurtPlayer("spike");
    }
  }

  for (let lavaItem of lava) {
    if (rectsCollide(player, lavaItem)) {
      hurtPlayer("lava");
    }
  }
}

function checkVictory() {
  if (playerDead) return;

  if (rectsCollide(player, flag)) {
    if (trophiesCollected < totalTrophies) {
      showTemporaryMessage(`Pegue os ${totalTrophies} troféus antes de vencer!`);
      player.x -= 40;
      return;
    }

    if (level === 1) {
      score += lives * 50;
      goToNextLevel();
      return;
    }

    victory = true;
    gameOver = true;

    const bonus = lives * 150;
    score += bonus;

    updateHud();

    showScreen(
      "Você venceu!",
      `Você completou as 2 fases! Pontuação final: ${score}. Bônus de vidas: ${bonus}.`
    );
  }
}

function hurtPlayer(type) {
  if (player.invincible > 0 || playerDead) return;

  lives--;

  if (type === "enemy") score -= 20;
  if (type === "spike") score -= 30;
  if (type === "lava") score -= 50;
  if (type === "fall") score -= 40;

  if (score < 0) score = 0;

  updateHud();

  if (lives <= 0) {
    killPlayer();
    return;
  }

  player.invincible = 90;
  player.vy = -9;

  if (type === "fall") {
    resetPlayer();
    cameraX = 0;
    return;
  }

  if (player.facing === 1) player.x -= 60;
  else player.x += 60;
}

function killPlayer() {
  lives = 0;
  updateHud();

  playerDead = true;
  gameOver = true;

  player.vx = 0;
  player.vy = 0;
  player.crouching = false;
  player.height = player.normalHeight;

  draw();

  setTimeout(() => {
    showScreen(
      "Você perdeu!",
      `Você ficou sem corações. Pontuação final: ${score}.`
    );
  }, 900);
}

function updateCamera() {
  cameraX = player.x - canvas.width / 2 + player.width / 2;

  if (cameraX < 0) cameraX = 0;

  if (cameraX > world.width - canvas.width) {
    cameraX = world.width - canvas.width;
  }
}

function drawBackground() {
  if (level === 1) {
    drawDayBackground();
  } else {
    drawNightBackground();
  }
}

function drawDayBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#38bdf8");
  sky.addColorStop(0.65, "#7dd3fc");
  sky.addColorStop(1, "#bae6fd");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fefce8";
  drawCloud(130 - cameraX * 0.25, 80);
  drawCloud(480 - cameraX * 0.25, 120);
  drawCloud(850 - cameraX * 0.25, 70);
  drawCloud(1280 - cameraX * 0.25, 110);
  drawCloud(1780 - cameraX * 0.25, 85);
  drawCloud(2450 - cameraX * 0.25, 115);
  drawCloud(3300 - cameraX * 0.25, 75);
  drawCloud(4300 - cameraX * 0.25, 110);

  ctx.fillStyle = "#16a34a";
  drawHill(-100 - cameraX * 0.35, 455, 350, 160);
  drawHill(350 - cameraX * 0.35, 455, 450, 210);
  drawHill(900 - cameraX * 0.35, 455, 420, 180);
  drawHill(1600 - cameraX * 0.35, 455, 500, 220);
  drawHill(2500 - cameraX * 0.35, 455, 550, 230);
  drawHill(3600 - cameraX * 0.35, 455, 520, 200);
  drawHill(4550 - cameraX * 0.35, 455, 620, 250);

  drawGoalPosts();
}

function drawNightBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#020617");
  sky.addColorStop(0.55, "#0f172a");
  sky.addColorStop(1, "#1e293b");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(850 - cameraX * 0.12, 70, 48, 48);
  ctx.fillStyle = "#020617";
  ctx.fillRect(870 - cameraX * 0.12, 62, 48, 48);

  ctx.fillStyle = "white";

  for (let i = 0; i < 35; i++) {
    const x = (i * 180 - cameraX * 0.18) % canvas.width;
    const y = 30 + (i * 47) % 190;
    ctx.fillRect(x, y, 3, 3);
  }

  ctx.fillStyle = "#0f766e";
  drawHill(-100 - cameraX * 0.35, 455, 350, 160);
  drawHill(350 - cameraX * 0.35, 455, 450, 210);
  drawHill(900 - cameraX * 0.35, 455, 420, 180);
  drawHill(1600 - cameraX * 0.35, 455, 500, 220);
  drawHill(2500 - cameraX * 0.35, 455, 550, 230);
  drawHill(3600 - cameraX * 0.35, 455, 520, 200);
  drawHill(4550 - cameraX * 0.35, 455, 620, 250);

  drawStadiumLights();
  drawGoalPosts();
}

function drawStadiumLights() {
  for (let i = 0; i < 5; i++) {
    const x = i * 1300 - (cameraX * 0.3) % 1300;

    ctx.fillStyle = "#334155";
    ctx.fillRect(x + 60, 130, 12, 325);

    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(x + 20, 110, 92, 25);

    ctx.fillStyle = "rgba(250, 204, 21, 0.18)";
    ctx.beginPath();
    ctx.moveTo(x + 20, 135);
    ctx.lineTo(x - 80, 455);
    ctx.lineTo(x + 210, 455);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCloud(x, y) {
  ctx.fillRect(x, y, 40, 24);
  ctx.fillRect(x + 24, y - 16, 48, 40);
  ctx.fillRect(x + 60, y, 46, 24);
  ctx.fillRect(x + 18, y + 14, 70, 18);
}

function drawHill(x, y, width, height) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + width / 2, y - height, x + width, y);
  ctx.closePath();
  ctx.fill();
}

function drawGoalPosts() {
  for (let i = 0; i < 7; i++) {
    const x = i * 900 - (cameraX * 0.4) % 900;

    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 5;
    ctx.strokeRect(x, 350, 95, 105);

    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1;

    for (let gx = x + 10; gx < x + 95; gx += 15) {
      ctx.beginPath();
      ctx.moveTo(gx, 350);
      ctx.lineTo(gx, 455);
      ctx.stroke();
    }

    for (let gy = 365; gy < 455; gy += 15) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + 95, gy);
      ctx.stroke();
    }
  }
}

function drawPlatforms() {
  for (let p of getAllPlatforms()) {
    const x = p.x - cameraX;

    ctx.fillStyle = level === 1 ? "#92400e" : "#334155";
    ctx.fillRect(x, p.y, p.width, p.height);

    if (level === 1) {
      ctx.fillStyle = p.type === "oneWay" ? "#86efac" : "#22c55e";
    } else {
      ctx.fillStyle = p.type === "oneWay" ? "#38bdf8" : "#0ea5e9";
    }

    ctx.fillRect(x, p.y, p.width, 14);

    ctx.fillStyle = level === 1 ? "#16a34a" : "#67e8f9";

    for (let i = 0; i < p.width; i += 24) {
      ctx.fillRect(x + i, p.y + 4, 12, 10);
    }

    ctx.strokeStyle = level === 1 ? "#451a03" : "#020617";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, p.y, p.width, p.height);
  }
}

function drawSpringPads() {
  for (let pad of springPads) {
    const x = pad.x - cameraX;
    const y = pad.y;

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x, y, pad.width, pad.height);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 4, y - 8, pad.width - 8, 8);

    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y - 8, pad.width, pad.height + 8);
  }
}

function drawCoins() {
  for (let coin of coins) {
    if (!coin.collected) {
      const x = coin.x - cameraX;
      const y = coin.y;

      ctx.fillStyle = "#facc15";
      ctx.fillRect(x + 6, y + 4, 18, 24);

      ctx.fillStyle = "#fef3c7";
      ctx.fillRect(x + 11, y + 7, 5, 18);

      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 6, y + 4, 18, 24);
    }
  }
}

function drawPowerBoxes() {
  for (let box of powerBoxes) {
    const x = box.x - cameraX;
    const y = box.y;

    ctx.fillStyle = box.used ? "#a16207" : "#facc15";
    ctx.fillRect(x, y, box.width, box.height);

    ctx.fillStyle = box.used ? "#78350f" : "#fef3c7";
    ctx.fillRect(x + 6, y + 6, box.width - 12, box.height - 12);

    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, box.width, box.height);

    ctx.fillStyle = box.used ? "#78350f" : "#7c2d12";
    ctx.font = "bold 28px monospace";
    ctx.fillText(box.used ? "✓" : "?", x + 12, y + 31);
  }
}

function drawBoots() {
  for (let boot of boots) {
    if (!boot.collected) {
      drawBoot(boot.x - cameraX, boot.y);
    }
  }
}

function drawBoot(x, y) {
  ctx.fillStyle = "#111827";
  ctx.fillRect(x + 3, y + 14, 24, 10);

  ctx.fillStyle = "#2563eb";
  ctx.fillRect(x + 6, y + 7, 16, 10);

  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(x + 10, y + 10, 10, 4);

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + 23, y + 17, 8, 5);

  ctx.fillStyle = "#111827";
  ctx.fillRect(x + 5, y + 24, 4, 4);
  ctx.fillRect(x + 14, y + 24, 4, 4);
  ctx.fillRect(x + 23, y + 24, 4, 4);

  ctx.strokeStyle = "#020617";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 3, y + 7, 28, 21);
}

function drawKickedBalls() {
  for (let ball of kickedBalls) {
    drawFootball(ball.x - cameraX + 12, ball.y + 12, 12);
  }
}

function drawFootball(cx, cy, r) {
  ctx.fillStyle = "white";
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  ctx.fillStyle = "black";
  ctx.fillRect(cx - 4, cy - 4, 8, 8);
  ctx.fillRect(cx - r + 2, cy - 2, 6, 5);
  ctx.fillRect(cx + r - 8, cy - 2, 6, 5);
  ctx.fillRect(cx - 3, cy - r + 2, 6, 5);
  ctx.fillRect(cx - 3, cy + r - 7, 6, 5);

  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - r, cy - r, r * 2, r * 2);
}

function drawTrophies() {
  for (let trophy of trophies) {
    if (trophy.collected) continue;

    const x = trophy.x - cameraX;
    const y = trophy.y;

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + 10, y + 6, 24, 20);
    ctx.fillRect(x + 17, y + 26, 10, 12);
    ctx.fillRect(x + 10, y + 38, 24, 6);

    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(x + 15, y + 10, 8, 8);

    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 10, y + 6, 24, 20);
  }
}

function drawEnemies() {
  for (let enemy of enemies) {
    if (!enemy.alive) continue;

    const x = enemy.x - cameraX;
    const y = enemy.y;

    if (enemy.hurtTimer > 0 && Math.floor(enemy.hurtTimer / 4) % 2 === 0) {
      ctx.fillStyle = "#ffffff";
    } else if (enemy.type === "zagueiro") {
      ctx.fillStyle = level === 1 ? "#dc2626" : "#f97316";
    } else if (enemy.type === "goleiro") {
      ctx.fillStyle = level === 1 ? "#22c55e" : "#14b8a6";
    } else {
      ctx.fillStyle = level === 1 ? "#a855f7" : "#8b5cf6";
    }

    ctx.fillRect(x, y, enemy.width, enemy.height);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + 8, y - 8, enemy.width - 16, 8);

    ctx.fillStyle = "white";
    ctx.fillRect(x + 10, y + 14, 8, 8);
    ctx.fillRect(x + 30, y + 14, 8, 8);

    ctx.fillStyle = "black";
    ctx.fillRect(x + 13, y + 17, 3, 3);
    ctx.fillRect(x + 33, y + 17, 3, 3);

    ctx.fillStyle = "#111827";
    ctx.fillRect(x + 14, y + 32, 20, 4);

    drawEnemyHealthBar(enemy, x, y);
  }
}

function drawEnemyHealthBar(enemy, x, y) {
  const barWidth = enemy.width;
  const hpPercent = enemy.hp / enemy.maxHp;

  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(x, y - 20, barWidth, 6);

  ctx.fillStyle = "#22c55e";
  ctx.fillRect(x, y - 20, barWidth * hpPercent, 6);

  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y - 20, barWidth, 6);
}

function drawSpikes() {
  for (let spike of spikes) {
    const x = spike.x - cameraX;
    const y = spike.y;

    ctx.fillStyle = level === 1 ? "#e5e7eb" : "#c084fc";

    ctx.beginPath();
    ctx.moveTo(x, y + spike.height);
    ctx.lineTo(x + spike.width / 2, y);
    ctx.lineTo(x + spike.width, y + spike.height);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = level === 1 ? "#64748b" : "#581c87";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawLava() {
  for (let lavaItem of lava) {
    const x = lavaItem.x - cameraX;
    const y = lavaItem.y;

    ctx.fillStyle = level === 1 ? "#dc2626" : "#312e81";
    ctx.fillRect(x, y, lavaItem.width, lavaItem.height);

    ctx.fillStyle = level === 1 ? "#fb923c" : "#60a5fa";

    for (let i = 0; i < lavaItem.width; i += 22) {
      ctx.fillRect(x + i, y + 4, 14, 8);
    }
  }
}

function drawFlag() {
  const x = flag.x - cameraX;
  const y = flag.y;

  const canWin = trophiesCollected >= totalTrophies;

  ctx.fillStyle = "#78350f";
  ctx.fillRect(x, y, 8, flag.height);

  ctx.fillStyle = canWin ? "#22c55e" : "#ef4444";
  ctx.fillRect(x + 8, y, 88, 45);

  ctx.fillStyle = "#fef3c7";
  ctx.font = "bold 16px monospace";

  if (level === 1) {
    ctx.fillText(canWin ? "FASE 2" : "!", x + 14, y + 30);
  } else {
    ctx.fillText(canWin ? "FIM" : "!", x + 22, y + 30);
  }
}

function drawPlayer() {
  if (playerDead) {
    drawDeadPlayer();
    return;
  }

  const x = player.x - cameraX;
  const y = player.y;

  if (player.invincible > 0 && Math.floor(player.invincible / 5) % 2 === 0) {
    return;
  }

  if (player.powerTimer > 0) {
    drawPowerAura(x, y);
  }

  const legMove = Math.sin(player.animation) * 5;
  const hasBoot = player.powerTimer > 0;

  ctx.save();

  if (player.facing === -1) {
    ctx.translate(x + player.width / 2, 0);
    ctx.scale(-1, 1);
    ctx.translate(-(x + player.width / 2), 0);
  }

  if (player.crouching) {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 8, y + 4, 26, 10);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + 10, y + 14, 24, 18);

    ctx.fillStyle = hasBoot ? "#22c55e" : "#2563eb";
    ctx.fillRect(x + 6, y + 30, 32, 14);

    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(x + 8, y + 42, 26, 6);

    if (hasBoot) {
      ctx.fillStyle = "#111827";
      ctx.fillRect(x + 30, y + 42, 16, 7);

      ctx.fillStyle = "#60a5fa";
      ctx.fillRect(x + 33, y + 43, 8, 3);
    }

    ctx.fillStyle = "white";
    ctx.fillRect(x + 27, y + 17, 6, 6);

    ctx.fillStyle = "black";
    ctx.fillRect(x + 30, y + 20, 2, 2);

    ctx.restore();
    return;
  }

  ctx.fillStyle = "#ef4444";
  ctx.fillRect(x + 7, y, 28, 12);

  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 9, y + 12, 26, 22);

  ctx.fillStyle = hasBoot ? "#22c55e" : "#2563eb";
  ctx.fillRect(x + 8, y + 34, 26, 26);

  ctx.fillStyle = "#facc15";
  ctx.fillRect(x - 2, y + 37, 12, 8);
  ctx.fillRect(x + 32, y + 37, 12, 8);

  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(x + 12, y + 60, 8, 16 + legMove);

  if (hasBoot) {
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(x + 25, y + 60, 8, 14 - legMove);

    ctx.fillStyle = "#111827";
    ctx.fillRect(x + 23, y + 73 - legMove, 21, 8);

    ctx.fillStyle = "#60a5fa";
    ctx.fillRect(x + 27, y + 75 - legMove, 10, 3);

    drawFootball(x + 52, y + 60, 8);
  } else {
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(x + 25, y + 60, 8, 16 - legMove);
  }

  ctx.fillStyle = "white";
  ctx.fillRect(x + 26, y + 17, 6, 6);

  ctx.fillStyle = "black";
  ctx.fillRect(x + 29, y + 20, 2, 2);

  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(x + 16, y + 28, 13, 3);

  ctx.restore();
}

function drawPowerAura(x, y) {
  const pulse = Math.sin(Date.now() / 90) * 4;

  ctx.strokeStyle = "rgba(37, 99, 235, 0.95)";
  ctx.lineWidth = 4;
  ctx.strokeRect(
    x - 8 - pulse / 2,
    y - 8 - pulse / 2,
    player.width + 16 + pulse,
    player.height + 16 + pulse
  );

  ctx.strokeStyle = "rgba(147, 197, 253, 0.7)";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    x - 14 - pulse / 2,
    y - 14 - pulse / 2,
    player.width + 28 + pulse,
    player.height + 28 + pulse
  );
}

function drawDeadPlayer() {
  const x = player.x - cameraX;
  const y = player.y + 35;

  ctx.save();

  ctx.translate(x + 20, y + 25);
  ctx.rotate(Math.PI / 2);

  ctx.fillStyle = "#ef4444";
  ctx.fillRect(-13, -35, 28, 12);

  ctx.fillStyle = "#facc15";
  ctx.fillRect(-11, -28, 24, 22);

  ctx.fillStyle = "#2563eb";
  ctx.fillRect(-13, -7, 26, 28);

  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(-8, 20, 8, 18);
  ctx.fillRect(4, 20, 8, 18);

  ctx.fillStyle = "black";
  ctx.font = "bold 16px monospace";
  ctx.fillText("X", -7, -15);
  ctx.fillText("X", 5, -15);

  ctx.restore();

  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.beginPath();
  ctx.ellipse(x + 25, y + 85, 45, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawMiniMap() {
  const mapWidth = 220;
  const mapHeight = 10;
  const x = canvas.width - mapWidth - 25;
  const y = 25;

  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(x - 10, y - 10, mapWidth + 20, 35);

  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(x, y, mapWidth, mapHeight);

  const playerPos = (player.x / world.width) * mapWidth;

  ctx.fillStyle = "#22c55e";
  ctx.fillRect(x + playerPos, y - 4, 8, 18);

  ctx.fillStyle = "white";
  ctx.font = "12px monospace";
  ctx.fillText("MAPA", x, y + 28);
}

function drawObjectives() {
  ctx.fillStyle = "rgba(37, 99, 235, 0.88)";
  ctx.fillRect(25, 20, 390, 150);

  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 3;
  ctx.strokeRect(25, 20, 390, 150);

  ctx.fillStyle = "#fef3c7";
  ctx.font = "bold 16px monospace";
  ctx.fillText(`FASE ${level}`, 40, 45);

  ctx.fillStyle = "white";
  ctx.fillText(`Troféus: ${trophiesCollected}/${totalTrophies}`, 40, 70);

  if (player.powerTimer > 0) {
    const seconds = Math.ceil(player.powerTimer / 60);
    ctx.fillText(`Chuteira especial: ${seconds}s`, 40, 95);
  } else {
    ctx.fillText("Chuteira especial: OFF", 40, 95);
  }

  ctx.fillText("E = chutar bola", 40, 120);

  if (level === 1) {
    ctx.fillText("Fase 1: obstáculos avançados", 40, 145);
  } else {
    ctx.fillText("Estádio noturno", 40, 145);
  }
}

function drawScoreInfo() {
  ctx.fillStyle = "rgba(249, 115, 22, 0.9)";
  ctx.fillRect(25, 185, 390, 115);

  ctx.strokeStyle = "#fed7aa";
  ctx.lineWidth = 3;
  ctx.strokeRect(25, 185, 390, 115);

  ctx.fillStyle = "white";
  ctx.font = "bold 15px monospace";
  ctx.fillText("+10 moeda", 40, 210);
  ctx.fillText("+25 caixa | +100 chuteira", 40, 235);
  ctx.fillText("+30 dano | +120 derrota", 40, 260);
  ctx.fillText("Trampolim dá super pulo", 40, 285);
}

function drawTempMessage() {
  if (tempMessageTimer > 0) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(canvas.width / 2 - 300, 80, 600, 55);

    ctx.fillStyle = "white";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.fillText(tempMessage, canvas.width / 2, 115);
    ctx.textAlign = "left";

    tempMessageTimer--;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBackground();
  drawPlatforms();
  drawLava();
  drawSpringPads();
  drawCoins();
  drawPowerBoxes();
  drawBoots();
  drawTrophies();
  drawSpikes();
  drawEnemies();
  drawKickedBalls();
  drawFlag();
  drawPlayer();
  drawMiniMap();
  drawObjectives();
  drawScoreInfo();
  drawTempMessage();
}

function update() {
  updateMovingPlatforms();
  updatePlayer();
  updateBoots();
  updateKickedBalls();
  updateEnemies();
  collectItems();
  checkObstacles();
  checkVictory();
  updateCamera();
  updateHud();
}

function gameLoop() {
  draw();

  if (!gameOver) {
    update();
    requestAnimationFrame(gameLoop);
  }
}

createLevel();
updateHud();
gameLoop();