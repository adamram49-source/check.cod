import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  onValue
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

/* 🔥 Firebase – מוכן לגמרי 🔥 */
const firebaseConfig = {
  apiKey: "AIzaSyAMp5-wqinWTl4z0ms6bmnXgm9EvqPcbug",
  authDomain: "mytwoplayergame.firebaseapp.com",
  databaseURL: "https://mytwoplayergame-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mytwoplayergame",
  storageBucket: "mytwoplayergame.firebasestorage.app",
  messagingSenderId: "1003705475156",
  appId: "1:1003705475156:web:0d56aeef31623413238dc1"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const createBtn = document.getElementById("createBtn");
const joinBtn = document.getElementById("joinBtn");
const codeInput = document.getElementById("codeInput");
const statusEl = document.getElementById("status");

let gameCode = "";

/* יצירת קוד */
function generateCode() {
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

/* פתיחת משחק */
createBtn.onclick = async () => {
  gameCode = generateCode();

  await set(ref(db, "games/" + gameCode), {
    createdAt: Date.now(),
    player1: true,
    player2: false
  });

  statusEl.textContent = "🎮 משחק נוצר | קוד: " + gameCode;
  listen();
};

/* הצטרפות */
joinBtn.onclick = async () => {
  gameCode = codeInput.value.trim().toUpperCase();
  if (!gameCode) return;

  const gameRef = ref(db, "games/" + gameCode);
  const snap = await get(gameRef);

  if (!snap.exists()) {
    statusEl.textContent = "❌ קוד לא קיים";
    return;
  }

  await set(ref(db, "games/" + gameCode + "/player2"), true);
  statusEl.textContent = "✅ הצטרפת למשחק";
  listen();
};

/* סנכרון בזמן אמת */
function listen() {
  onValue(ref(db, "games/" + gameCode), (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    statusEl.textContent =
      `קוד: ${gameCode} | ` +
      `שחקן 1: ${data.player1 ? "✔️" : "❌"} | ` +
      `שחקן 2: ${data.player2 ? "✔️" : "❌"}`;
  });
}
