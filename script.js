class TicTacToe {
  constructor() {
    this.board = Array(9).fill('');
    this.currentPlayer = 'X';
    this.gameActive = true;

    this.winningConditions = [
      [0,1,2], [3,4,5], [6,7,8], // filas
      [0,3,6], [1,4,7], [2,5,8], // columnas
      [0,4,8], [2,4,6]           // diagonales
    ];

    this.cells = document.querySelectorAll('.cell');
    this.turnIndicator = document.getElementById('turn-indicator');
    this.restartBtn = document.getElementById('restart-btn');

    this.startGame();
  }

  startGame() {
    this.board.fill('');
    this.currentPlayer = 'X';
    this.gameActive = true;

    this.cells.forEach(cell => {
      cell.textContent = '';
      cell.classList.remove('x', 'o', 'winning');
      cell.addEventListener('click', (e) => this.handleCellClick(e), { once: true });
    });

    this.updateTurnIndicator();

    this.restartBtn.addEventListener('click', () => this.startGame());
  }

  handleCellClick(e) {
    if (!this.gameActive) return;

    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (this.board[index] !== '') return;

    this.board[index] = this.currentPlayer;
    cell.textContent = this.currentPlayer;
    cell.classList.add(this.currentPlayer.toLowerCase());

    if (this.checkWinner()) {
      this.highlightWinner(this.checkWinner());
      this.turnIndicator.textContent = `¡Jugador ${this.currentPlayer} ganó! 🎉`;
      this.gameActive = false;
      return;
    }

    if (!this.board.includes('')) {
      this.turnIndicator.textContent = "¡Empate!";
      this.gameActive = false;
      return;
    }

    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    this.updateTurnIndicator();
  }

  updateTurnIndicator() {
    this.turnIndicator.textContent = `Turno de: ${this.currentPlayer}`;
  }

  checkWinner() {
    for (let combo of this.winningConditions) {
      const [a, b, c] = combo;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        return combo;
      }
    }
    return null;
  }

  highlightWinner(combo) {
    combo.forEach(i => {
      this.cells[i].classList.add('winning');
    });
  }
}

new TicTacToe();
