import { motion } from "framer-motion";
import { Card } from "@/types/game";

interface GameCardProps {
  card: Card;
  onClick: () => void;
  disabled: boolean;
}

const GameCard = ({ card, onClick, disabled }: GameCardProps) => {
  const { isFlipped, isMatched, emoji } = card;

  return (
    <div className="perspective-1000" style={{ perspective: "1000px" }}>
      <motion.button
        onClick={onClick}
        disabled={disabled || isFlipped || isMatched}
        className="relative w-full aspect-square cursor-pointer"
        whileHover={!isFlipped && !isMatched ? { scale: 1.05 } : {}}
        whileTap={!isFlipped && !isMatched ? { scale: 0.95 } : {}}
      >
        <motion.div
          className="relative w-full h-full"
          initial={false}
          animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Card Back */}
          <div
            className={`absolute inset-0 rounded-xl flex items-center justify-center game-card-shadow transition-all duration-300 ${
              isMatched
                ? "bg-card-matched success-glow"
                : "bg-card-back hover:game-card-glow"
            }`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="text-3xl md:text-4xl opacity-30">❓</div>
          </div>

          {/* Card Front */}
          <div
            className={`absolute inset-0 rounded-xl flex items-center justify-center game-card-shadow transition-all duration-300 ${
              isMatched ? "bg-card-matched success-glow" : "bg-card"
            }`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <span className="text-4xl md:text-5xl">{emoji}</span>
          </div>
        </motion.div>
      </motion.button>
    </div>
  );
};

export default GameCard;
