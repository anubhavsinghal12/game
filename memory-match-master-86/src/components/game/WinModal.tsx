import { motion, AnimatePresence } from "framer-motion";
import { Trophy, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WinModalProps {
  isOpen: boolean;
  timer: number;
  moves: number;
  onRestart: () => void;
}

const WinModal = ({ isOpen, timer, moves, onRestart }: WinModalProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Calculate stars based on performance
  const getStars = () => {
    if (moves <= 12) return 3;
    if (moves <= 18) return 2;
    return 1;
  };

  const stars = getStars();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="glass-panel rounded-2xl p-8 max-w-md w-full text-center"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative inline-block">
                <Trophy className="w-20 h-20 text-accent mx-auto mb-4" />
                <Sparkles className="w-8 h-8 text-primary absolute -top-2 -right-2 animate-pulse-glow" />
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-display font-bold text-foreground mb-2"
            >
              You Won! 🎉
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mb-6"
            >
              Congratulations on completing the game!
            </motion.p>

            {/* Stars */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="flex justify-center gap-2 mb-6"
            >
              {[1, 2, 3].map((star) => (
                <motion.span
                  key={star}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: star <= stars ? 360 : 0 }}
                  transition={{ delay: 0.6 + star * 0.1, duration: 0.5 }}
                  className={`text-4xl ${
                    star <= stars ? "" : "opacity-30 grayscale"
                  }`}
                >
                  ⭐
                </motion.span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="text-2xl font-display font-bold text-primary">
                  {formatTime(timer)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground">Moves</p>
                <p className="text-2xl font-display font-bold text-secondary">
                  {moves}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                onClick={onRestart}
                size="lg"
                className="w-full font-display text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WinModal;
