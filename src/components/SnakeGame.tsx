import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Direction, Point } from "../types";

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = "UP";

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((p) => p.x === newFood.x && p.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    onScoreChange(0);
    setGameStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
          if (directionRef.current !== "DOWN") setDirection("UP");
          break;
        case "ArrowDown":
          if (directionRef.current !== "UP") setDirection("DOWN");
          break;
        case "ArrowLeft":
          if (directionRef.current !== "RIGHT") setDirection("LEFT");
          break;
        case "ArrowRight":
          if (directionRef.current !== "LEFT") setDirection("RIGHT");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = prev[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case "UP":
            newHead.y -= 1;
            break;
          case "DOWN":
            newHead.y += 1;
            break;
          case "LEFT":
            newHead.x -= 1;
            break;
          case "RIGHT":
            newHead.x += 1;
            break;
        }

        // Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prev;
        }

        // Self Collision
        if (prev.some((p) => p.x === newHead.x && p.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            onScoreChange(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, food, onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Food
    ctx.fillStyle = "#ff00ff";
    ctx.shadowBlur = 0;
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Draw Snake
    snake.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? "#00ffff" : "rgba(0, 255, 255, 0.4)";
      ctx.fillRect(
        p.x * cellSize + 1,
        p.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
      
      // Glitch outline
      if (Math.random() > 0.95) {
        ctx.strokeStyle = "#ff00ff";
        ctx.strokeRect(p.x * cellSize - 1, p.y * cellSize - 1, cellSize + 2, cellSize + 2);
      }
    });

    // Grid lines (subtle)
    ctx.strokeStyle = "rgba(0, 255, 255, 0.1)";
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="glitch-border p-1 bg-black overflow-hidden relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-black/80 cursor-none grayscale-[50%] contrast-[150%]"
        />

        {!gameStarted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10 p-8 text-center">
            <h2 className="text-2xl glitch-text mb-8" data-text="&gt; OVERRIDE_GRID">&gt; OVERRIDE_GRID</h2>
            <motion.button
              whileHover={{ scale: 1.05, border: '2px solid #ff00ff' }}
              whileTap={{ scale: 0.95 }}
              onClick={resetGame}
              className="px-10 py-4 bg-transparent border-2 border-cyan text-cyan font-pixel text-xs tracking-[0.2em] hover:bg-cyan hover:text-black transition-all"
            >
              EXECUTE_INIT()
            </motion.button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 z-20">
            <h2 className="text-5xl glitch-text text-magenta mb-4" data-text="FATA_L ERR">FATA_L ERR</h2>
            <p className="font-mono text-cyan/60 text-[10px] mb-8 uppercase tracking-widest leading-relaxed">
              &gt; MEMORY CORRUPTION DETECTED<br/>
              &gt; SEGMENTATION FAULT AT {score}<br/>
              &gt; REBOOTING SYSTEM...
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetGame}
              className="px-10 py-4 border-2 border-magenta text-magenta font-pixel text-xs tracking-[0.2em] hover:bg-magenta hover:text-black transition-all"
            >
              WARM_REBOOT()
            </motion.button>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-8 text-[9px] font-mono text-cyan/40 uppercase tracking-widest text-center w-full">
        <div>^ ORIENTATION_UP</div>
        <div>v ORIENTATION_DOWN</div>
        <div>&lt; ORIENTATION_LEFT</div>
        <div>&gt; ORIENTATION_RIGHT</div>
      </div>
    </div>
  );
}
