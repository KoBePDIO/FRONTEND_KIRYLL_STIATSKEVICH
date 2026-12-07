// Базовый игрок хранит закрытые данные и управляет счётом.
class Player {
  #name;
  #score = 0;

  constructor(name) {
    this.#name = name;
  }

  get name() {
    return this.#name;
  }

  get score() {
    return this.#score;
  }

  addPoint() {
    this.#score += 1;
  }
}

// Ход человека приходит из выбранной кнопки.
class HumanPlayer extends Player {
  makeMove(move) {
    return move;
  }
}

// Компьютер выбирает случайный ход.
class ComputerPlayer extends Player {
  makeMove() {
    const moves = ["rock", "scissors", "paper"];
    return moves[Math.floor(Math.random() * moves.length)];
  }
}

// Управляет раундом и определяет победителя по ходам.
class Game {
  constructor(player, computer) {
    this.player = player;
    this.computer = computer;
  }

  // Статический метод вычисляет результат без создания объекта Game.
  static getWinner(playerMove, computerMove) {
    if (playerMove === computerMove) return "draw";

    const playerWins = {
      rock: "scissors",
      scissors: "paper",
      paper: "rock"
    };

    return playerWins[playerMove] === computerMove ? "player" : "computer";
  }

  play(playerMove) {
    // Одинаковый вызов makeMove работает по-разному для каждого класса игрока.
    const computerMove = this.computer.makeMove();
    const winner = Game.getWinner(this.player.makeMove(playerMove), computerMove);

    if (winner === "player") this.player.addPoint();
    if (winner === "computer") this.computer.addPoint();

    return { playerMove, computerMove, winner };
  }
}

// Подписи ходов и объекты участников игры.
const moveNames = {
  rock: "камень",
  scissors: "ножницы",
  paper: "бумагу"
};
const player = new HumanPlayer("Вы");
const computer = new ComputerPlayer("Компьютер");
const game = new Game(player, computer);
const resultElement = document.querySelector("#result");
const scoreElement = document.querySelector("#score");

// По нажатию кнопки проводим раунд и обновляем результат на странице.
document.querySelectorAll("[data-move]").forEach((button) => {
  button.addEventListener("click", () => {
    const result = game.play(button.dataset.move);
    const outcome = {
      player: "Вы выиграли!",
      computer: "Вы проиграли.",
      draw: "Ничья."
    };

    resultElement.textContent =
      `Вы: ${moveNames[result.playerMove]} — компьютер: ${moveNames[result.computerMove]}. ${outcome[result.winner]}`;
    scoreElement.textContent = `${player.score} : ${computer.score}`;
  });
});
