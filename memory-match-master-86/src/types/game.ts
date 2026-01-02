export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedCards: number[];
  moves: number;
  matches: number;
  isGameWon: boolean;
  timer: number;
  isPlaying: boolean;
}
