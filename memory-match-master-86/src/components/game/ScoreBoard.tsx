import { Timer, MousePointerClick, Trophy } from "lucide-react";

interface ScoreBoardProps {
  timer: number;
  moves: number;
  matches: number;
  totalPairs: number;
}

const ScoreBoard = ({ timer, moves, matches, totalPairs }: ScoreBoardProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
      <div className="glass-panel rounded-xl px-4 py-3 md:px-6 md:py-4 flex items-center gap-3">
        <Timer className="w-5 h-5 md:w-6 md:h-6 text-primary" />
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Time
          </p>
          <p className="text-lg md:text-xl font-display font-bold text-foreground">
            {formatTime(timer)}
          </p>
        </div>
      </div>

      <div className="glass-panel rounded-xl px-4 py-3 md:px-6 md:py-4 flex items-center gap-3">
        <MousePointerClick className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Moves
          </p>
          <p className="text-lg md:text-xl font-display font-bold text-foreground">
            {moves}
          </p>
        </div>
      </div>

      <div className="glass-panel rounded-xl px-4 py-3 md:px-6 md:py-4 flex items-center gap-3">
        <Trophy className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Matches
          </p>
          <p className="text-lg md:text-xl font-display font-bold text-foreground">
            {matches}/{totalPairs}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
