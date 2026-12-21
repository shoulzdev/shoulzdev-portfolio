"use client";

import { useMemo, useState } from "react";

const FILES = "abcdefgh";
const moves = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];

/** A small interactive chessboard: click the knight's highlighted squares to move it. */
export function KnightBoard() {
  const [pos, setPos] = useState<[number, number]>([1, 0]); // b1
  const [count, setCount] = useState(0);

  const legal = useMemo(() => {
    const s = new Set<string>();
    moves.forEach(([dx, dy]) => {
      const x = pos[0] + dx;
      const y = pos[1] + dy;
      if (x >= 0 && x < 8 && y >= 0 && y < 8) s.add(`${x},${y}`);
    });
    return s;
  }, [pos]);

  const name = (x: number, y: number) => `${FILES[x]}${y + 1}`;

  return (
    <div>
      <div
        role="grid"
        aria-label="Chessboard with a knight. Select a highlighted square to move it."
        className="grid aspect-square w-full max-w-[26rem] grid-cols-8 overflow-hidden rounded-lg border border-line"
      >
        {Array.from({ length: 64 }, (_, i) => {
          const x = i % 8;
          const y = 7 - Math.floor(i / 8);
          const dark = (x + y) % 2 === 0;
          const isKnight = pos[0] === x && pos[1] === y;
          const isLegal = legal.has(`${x},${y}`);
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              disabled={!isLegal}
              aria-label={isKnight ? `Knight on ${name(x, y)}` : isLegal ? `Move knight to ${name(x, y)}` : name(x, y)}
              onClick={() => {
                setPos([x, y]);
                setCount((c) => c + 1);
              }}
              className={`relative grid place-items-center text-[clamp(1.1rem,4.6vw,2rem)] transition-colors ${
                dark ? "bg-graphite-2" : "bg-graphite"
              } ${isLegal ? "cursor-pointer hover:bg-violet/40" : "cursor-default"} disabled:opacity-100`}
            >
              {isLegal && <span className="h-2 w-2 rounded-full bg-violet" aria-hidden="true" />}
              {isKnight && (
                <span className="text-violet-soft" aria-hidden="true">
                  ♞
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-mute" aria-live="polite">
        Knight on {name(pos[0], pos[1])} · {count} move{count === 1 ? "" : "s"}
      </p>
    </div>
  );
}
