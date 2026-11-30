// Read-only game replay board (chessboard.js + chess.js, both loaded by the
// puzzle include). The PGN lives in <script type="text/plain" id="game-pgn">.
(function () {
  var root = document.querySelector(".game-viewer");
  if (!root || typeof window.Chessboard !== "function" || typeof window.Chess !== "function") return;

  var pgnEl = document.getElementById("game-pgn");
  var parsed = new Chess();
  if (!pgnEl || !parsed.load_pgn(pgnEl.textContent.trim())) return;
  var moves = parsed.history();

  var game = new Chess();
  var idx = 0;
  var statusEl = document.getElementById("game-status");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  var board = Chessboard("game-board", {
    position: "start",
    draggable: false,
    pieceTheme: root.dataset.pieceBase + "{piece}.png"
  });

  function render() {
    game = new Chess();
    for (var i = 0; i < idx; i++) game.move(moves[i]);
    board.position(game.fen());
    if (idx === 0) {
      statusEl.textContent = lang === "en" ? "Starting position" : "Beginstelling";
    } else {
      var n = Math.ceil(idx / 2);
      statusEl.textContent = n + (idx % 2 ? ". " : "... ") + moves[idx - 1] +
        (idx === moves.length ? " (0–1)" : "");
    }
  }

  function go(i) { idx = Math.max(0, Math.min(moves.length, i)); render(); }

  document.getElementById("game-start").addEventListener("click", function () { go(0); });
  document.getElementById("game-prev").addEventListener("click", function () { go(idx - 1); });
  document.getElementById("game-next").addEventListener("click", function () { go(idx + 1); });
  document.getElementById("game-end").addEventListener("click", function () { go(moves.length); });
  document.addEventListener("keydown", function (e) {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") go(idx - 1);
    else if (e.key === "ArrowRight") go(idx + 1);
  });
  window.addEventListener("resize", function () { board.resize(); });
  render();
})();
