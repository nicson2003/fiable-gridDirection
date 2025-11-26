export type Direction = "NORTH" | "EAST" | "SOUTH" | "WEST";

export interface ParsedInput {
  x: number;
  y: number;
  direction: Direction;
}

export function parseInput(input: string): ParsedInput | null {
  try {
    const [coords, dirRaw] = input.trim().split(/\s+/);
    const [xStr, yStr] = coords.split(",");
    const x = parseInt(xStr, 10);
    const y = parseInt(yStr, 10);
    const direction = dirRaw?.toUpperCase() as Direction;

    if (
      Number.isNaN(x) ||
      Number.isNaN(y) ||
      x < 0 ||
      x > 4 ||
      y < 0 ||
      y > 4 ||
      !["NORTH", "EAST", "SOUTH", "WEST"].includes(direction)
    ) {
      return null;
    }
    return { x, y, direction };
  } catch {
    return null;
  }
}

const directions = ["NORTH", "EAST", "SOUTH", "WEST"];

export function generateOptions(size: number = 5): string[] {
  const options: string[] = [];
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      for (const dir of directions) {
        options.push(`${x},${y} ${dir}`);
      }
    }
  }
  return options;
}