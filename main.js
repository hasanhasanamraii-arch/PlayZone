
const games = {
  hokm: { name: "حکم", min: 4, max: 4, icon: "🃏" },
  ludo: { name: "منچ", min: 2, max: 4, icon: "🎲" },
  uno: { name: "اونو", min: 2, max: 4, icon: "🟥" },
  backgammon: { name: "تخته‌نرد", min: 2, max: 2, icon: "♟️" }
};

const app = document.getElementById("app");

function getRoom(code) {
  try {
    return JSON.parse(localStorage.getItem("playzone_room_" + code));
  } catch {
    return null;
  }
}

function saveRoom(code, room) {
  localStorage.setItem("playzone_room_" + code, JSON.stringify(room));
}

function modal(content) {
  document.getElementById("roomModal")?.remove();

  const el = document.createElement("div");
  el.id = "roomModal";
  el.innerHTML = `<div class="room-box">${content}</div>`;
  app.appendChild(el);

  el.addEventListener("click", e => {
    if (e.target === el) el.remove();
  });

  el.querySelector(".close-room")?.addEventListener("click", () => el.remove());
  return el;
}

function showNameScreen(title, subtitle, onConfirm) {
  const el = modal(`
    <button class="close-room">✕</button>
    <div class="pz-icon">👤</div>
    <h2>${title}</h2>
    <p>${subtitle}</p>
    <div class="pz-input-wrap">
      <span>✦</span>
      <input id="playerName" maxlength="18" placeholder="اسم بازیکنت رو بنویس..." autocomplete="off">
    </div>
    <p class="pz-error" id="formError"></p>
    <button class="pz-main-btn" id="confirmName">ادامه <span>←</span></button>
  `);

  const input = el.querySelector("#playerName");
  const error = el.querySelector("#formError");

  el.querySelector("#confirmName").onclick = () => {
    const name = input.value.trim();
    if (name.length < 2) {
      error.textContent = "اسم باید حداقل ۲ حرف داشته باشه.";
      input.focus();
      return;
    }
    onConfirm(name);
  };

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") el.querySelector("#confirmName").click();
  });

  setTimeout(() => input.focus(), 50);
}

function showRoomMenu() {
  const el = modal(`
    <button class="close-room">✕</button>
    <div class="pz-icon">⚡</div>
    <h2>ساخت اتاق خصوصی</h2>
    <p>بازی موردعلاقه‌ات رو انتخاب کن</p>

    <div class="room-games">
      ${Object.entries(games).map(([id, game]) => `
        <button class="room-game" data-game="${id}">
          <span class="pz-game-icon">${game.icon}</span>
          <strong>${game.name}</strong>
          <small>${game.min === game.max ? game.min : game.min + " تا " + game.max} بازیکن</small>
        </button>
      `).join("")}
    </div>

    <div id="roomSettings" hidden>
      <div class="pz-divider"></div>
      <h3 id="selectedGame"></h3>
      <label for="playerCount">تعداد بازیکنان</label>
      <select id="playerCount"></select>
      <button class="pz-main-btn" id="continueCreate">ادامه و ساخت اتاق ←</button>
    </div>
  `);

  el.querySelectorAll(".room-game").forEach(button => {
    button.onclick = () => {
      el.querySelectorAll(".room-game").forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");

      const id = button.dataset.game;
      const game = games[id];
      const select = el.querySelector("#playerCount");

      el.dataset.selectedGame = id;
      el.querySelector("#selectedGame").textContent = game.icon + "  " + game.name;

      select.innerHTML = "";
      for (let i = game.min; i <= game.max; i++) {
        select.innerHTML += `<option value="${i}">${i} بازیکن</option>`;
      }

      el.querySelector("#roomSettings").hidden = false;
    };
  });

  el.querySelector("#continueCreate").onclick = () => {
    const id = el.dataset.selectedGame;
    if (!id) return;

    const count = Number(el.querySelector("#playerCount").value);

    showNameScreen("نام بازیکنت چیه؟", "اسم تو در لابی به بقیه نمایش داده می‌شه.", name => {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      const room = {
        game: id,
        count,
        players: [{ name }],
        status: "waiting"
      };

      saveRoom(code, room);
      renderLobby(code, true);
    });
  };
}

function showJoinScreen() {
  const el = modal(`
    <button class="close-room">✕</button>
    <div class="pz-icon">🔐</div>
    <h2>ورود به اتاق</h2>
    <p>کد دعوتی که دوستت فرستاده وارد کن</p>
    <div class="pz-input-wrap">
      <span>⌘</span>
      <input id="roomCode" maxlength="6" placeholder="مثلاً A8K2XZ" autocomplete="off" dir="ltr">
    </div>
    <p class="pz-error" id="formError"></p>
    <button class="pz-main-btn" id="checkRoom">بررسی کد و ادامه ←</button>
  `);

  const input = el.querySelector("#roomCode");
  input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  });

  el.querySelector("#checkRoom").onclick = () => {
    const code = input.value.trim().toUpperCase();
    const room = getRoom(code);
    const error = el.querySelector("#formError");

    if (code.length !== 6) {
      error.textContent = "کد اتاق باید ۶ کاراکتر باشه.";
      return;
    }
    if (!room) {
      error.textContent = "اتاق پیدا نشد؛ کد رو بررسی کن.";
      return;
    }
    if (room.players.length >= room.count) {
      error.textContent = "ظرفیت این اتاق تکمیل شده.";
      return;
    }

    showNameScreen("خوش اومدی!", "برای ورود به لابی اسمت رو وارد کن.", name => {
      room.players.push({ name });
      saveRoom(code, room);
      renderLobby(code, false);
    });
  };

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") el.querySelector("#checkRoom").click();
  });

  setTimeout(() => input.focus(), 50);
}

function renderLobby(code, isHost = false) {
  const room = getRoom(code);
  if (!room) return;

  const game = games[room.game];

  const el = modal(`
    <button class="close-room">✕</button>
    <div class="pz-icon">${game.icon}</div>
    <h2>لابی بازی ${game.name}</h2>
    <p>کد دعوت رو برای دوستات بفرست</p>

    <div class="pz-code-box">
      <small>کد اختصاصی اتاق</small>
      <strong dir="ltr">${code}</strong>
      <button id="copyLobbyCode">کپی کد</button>
    </div>

    <div class="pz-player-heading">
      <strong>بازیکنان</strong>
      <span>${room.players.length} / ${room.count}</span>
    </div>

    <div class="lobby-players">
      ${room.players.map((player, index) => `
        <div class="lobby-player">
          <span class="pz-avatar">${index === 0 ? "👑" : "👤"}</span>
          <span>${escapeHTML(player.name)}</span>
          <small>${index === 0 ? "میزبان" : "بازیکن"}</small>
        </div>
      `).join("")}
      ${Array.from({ length: Math.max(0, room.count - room.players.length) }, () => `
        <div class="lobby-player pz-empty">
          <span class="pz-avatar">＋</span>
          <span>منتظر بازیکن...</span>
          <small>خالی</small>
        </div>
      `).join("")}
    </div>

    <p class="pz-status">${room.players.length < room.count ? "⏳ منتظر ورود بازیکنان هستیم..." : "✨ همه بازیکنان حاضرند!"}</p>

    ${isHost ? `<button class="pz-main-btn" id="startGame" ${room.players.length < room.count ? "disabled" : ""}>شروع بازی 🚀</button>` : ""}
    <button class="pz-secondary-btn" id="refreshLobby">به‌روزرسانی لابی ↻</button>
  `);

  el.querySelector("#copyLobbyCode").onclick = async () => {
    try {
      await navigator.clipboard.writeText(code);
      el.querySelector("#copyLobbyCode").textContent = "کپی شد ✓";
    } catch {
      el.querySelector("#copyLobbyCode").textContent = code;
    }
  };

  el.querySelector("#refreshLobby").onclick = () => renderLobby(code, isHost);

  el.querySelector("#startGame")?.addEventListener("click", () => {
    const status = el.querySelector(".pz-status");
    status.textContent = "🎮 آماده‌ایم! اجرای بازی رو در مرحله بعد می‌سازیم.";
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    const game = games[card.dataset.game];
    if (game) {
      modal(`
        <button class="close-room">✕</button>
        <div class="pz-icon">${game.icon}</div>
        <h2>${game.name}</h2>
        <p>این بازی به‌زودی آماده می‌شه!</p>
        <button class="pz-main-btn" onclick="document.getElementById('roomModal')?.remove()">باشه</button>
      `);
    }
  });
});

document.getElementById("quickMatch")?.addEventListener("click", () => {
  modal(`
    <button class="close-room">✕</button>
    <div class="pz-icon">⚡</div>
    <h2>بازی سریع</h2>
    <p>سیستم پیدا کردن بازیکن آنلاین رو در مرحله بعد فعال می‌کنیم.</p>
  `);
});

document.getElementById("createRoom")?.addEventListener("click", showRoomMenu);
document.getElementById("joinRoom")?.addEventListener("click", showJoinScreen);
