import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import GameCard from "./GameCard";
import ScoreBoard from "./ScoreBoard";
import WinModal from "./WinModal";
import { Card, GameState } from "@/types/game";

const EMOJIS = ["🐶", "🐱", "🐼", "🦊", "🦁", "🐸", "🐵", "🐰"];

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (): Card[] => {
  const pairedEmojis = [...EMOJIS, ...EMOJIS];
  const shuffled = shuffleArray(pairedEmojis);
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
};

const initialState: GameState = {
  cards: [],
  flippedCards: [],
  moves: 0,
  matches: 0,
  isGameWon: false,
  timer: 0,
  isPlaying: false,
};

const GameBoard = () => {
  const [state, setState] = useState<GameState>({
    ...initialState,
    cards: createCards(),
  });

  const { cards, flippedCards, moves, matches, isGameWon, timer, isPlaying } =
    state;

  // Timer effect
  useEffect(() => {
    let interval: number | undefined;
    if (isPlaying && !isGameWon) {
      interval = window.setInterval(() => {
        setState((prev) => ({ ...prev, timer: prev.timer + 1 }));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isGameWon]);

  // Check for matches
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      const firstCard = cards[first];
      const secondCard = cards[second];

      if (firstCard.emoji === secondCard.emoji) {
        // Match found
        setTimeout(() => {
          setState((prev) => {
            const newCards = prev.cards.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isMatched: true }
                : card
            );
            const newMatches = prev.matches + 1;
            return {
              ...prev,
              cards: newCards,
              flippedCards: [],
              matches: newMatches,
              isGameWon: newMatches === EMOJIS.length,
            };
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setState((prev) => ({
            ...prev,
            cards: prev.cards.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isFlipped: false }
                : card
            ),
            flippedCards: [],
          }));
        }, 1000);
      }
    }
  }, [flippedCards, cards]);

  const handleCardClick = useCallback(
    (index: number) => {
      if (flippedCards.length === 2) return;
      if (cards[index].isFlipped || cards[index].isMatched) return;

      // Start game on first click
      if (!isPlaying) {
        setState((prev) => ({ ...prev, isPlaying: true }));
      }

      setState((prev) => ({
        ...prev,
        cards: prev.cards.map((card, i) =>
          i === index ? { ...card, isFlipped: true } : card
        ),
        flippedCards: [...prev.flippedCards, index],
        moves: prev.flippedCards.length === 1 ? prev.moves + 1 : prev.moves,
      }));
    },
    [flippedCards, cards, isPlaying]
  );

  const handleRestart = () => {
    setState({
      ...initialState,
      cards: createCards(),
    });
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <ScoreBoard
        timer={timer}
        moves={moves}
        matches={matches}
        totalPairs={EMOJIS.length}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-4 gap-3 md:gap-4 my-8"
      >
        {cards.map((card, index) => (
          <GameCard
            key={card.id}
            card={card}
            onClick={() => handleCardClick(index)}
            disabled={flippedCards.length === 2}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex justify-center"
      >
        <Button
          onClick={handleRestart}
          variant="outline"
          size="lg"
          className="font-display border-border hover:bg-muted text-foreground"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Restart Game
        </Button>
      </motion.div>

      {/* Start hint */}
      {!isPlaying && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground mt-6 flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4" />
          Click a card to start the game
        </motion.p>
      )}

      <WinModal
        isOpen={isGameWon}
        timer={timer}
        moves={moves}
        onRestart={handleRestart}
      />
    </div>
  );
};

export default GameBoard;
