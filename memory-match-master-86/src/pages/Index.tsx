import { motion } from "framer-motion";
import { Brain, Sparkles } from "lucide-react";
import GameBoard from "@/components/game/GameBoard";

const Index = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Brain className="w-10 h-10 text-primary" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Memory Game
          </h1>
          <Sparkles className="w-8 h-8 text-accent animate-pulse-glow" />
        </div>
        <p className="text-muted-foreground text-lg">
          Match all the pairs to win! Test your memory.
        </p>
      </motion.header>

      <main>
        <GameBoard />
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center mt-12 text-sm text-muted-foreground"
      >
        <p>Built with ❤️ by Anubhav Singhal | CodeClause Internship</p>
      </motion.footer>
    </div>
  );
};

export default Index;
