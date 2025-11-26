import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  Alert,
  Box,
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { parseInput } from "../utils/helper";

interface GridDirectionProps {
  input: string;
  size?: number;
}

const directionRotation: Record<string, number> = {
  NORTH: 0,
  EAST: 90,
  SOUTH: 180,
  WEST: 270,
};

export const GridDirection: React.FC<GridDirectionProps> = ({
  input,
  size = 5,
}) => {
  const parsed = parseInput(input);

  return (
    <Box display="inline-block">
      {parsed === null && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Invalid input. Use "x,y DIRECTION" with x,y in 0–{size - 1} and
          direction in NORTH|EAST|SOUTH|WEST.
        </Alert>
      )}

      <Table
        sx={{
          border: "1px solid #ddd",
          width: 300,
          height: 300,
          tableLayout: "fixed",
        }}
      >
        <TableBody>
          {Array.from({ length: size }).map((_, rowIdx) => (
            <TableRow key={rowIdx}>
              {Array.from({ length: size }).map((_, colIdx) => {
                const cellY = size - 1 - rowIdx; // bottom-left is (0,0)
                const cellX = colIdx;
                const isObject =
                  parsed && parsed.x === cellX && parsed.y === cellY;
                return (
                  <TableCell
                    key={`${rowIdx}-${colIdx}`}
                    sx={{
                      border: "1px solid #ddd",
                      width: `${100 / size}%`,
                      height: 60,
                      textAlign: "center",
                      p: 0,
                    }}
                  >
                    {isObject && (
                      <ArrowUpwardIcon
                        sx={{
                          transform: `rotate(${
                            directionRotation[parsed!.direction]
                          }deg)`,
                          color: "primary.main",
                          fontSize: 28,
                        }}
                      />
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
