import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { cubeViews, simplify } from './views.mjs';
import { initTables, solve } from './twophase.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function findSolution(cube: Cube): number[] {
  // Preserve the house solution whenever it fits the initial node allowance.
  const initial = solve(cube, { maxLength: 22, nodes: 12_000_000, first: true }).moves
    ?? solve(cube, { maxLength: 32, nodes: 12_000_000, first: true }).moves;
  if (initial === null) throw new Error('No baseline solution');
  let best = simplify(initial);
  const views = cubeViews(cube);
  // Deepen the node allowance across all six views, tightening the length
  // bound whenever any view finds a shorter solution.
  for (const allowance of [1_500_000, 8_000_000]) {
    for (const view of views) {
      if (best.length <= 14) return best; // 14 is the lowest scoring par.
      const nodes = Math.min(allowance, best.length <= 16 ? 500_000 : best.length === 17 ? 4_000_000 : 8_000_000);
      const { moves } = solve(view.cube, { maxLength: best.length - 1, nodes });
      if (moves !== null) {
        const candidate = simplify(view.restore(moves));
        if (candidate.length < best.length) best = candidate;
      }
    }
  }
  return best;
}

initTables();
const ids = readdirSync(input, { withFileTypes: true })
  .filter((item) => item.isDirectory())
  .map((item) => item.name)
  .sort();
for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt is invalid`);
  const moves = findSolution(cube);
  if (!cube.clone().apply(moves).isSolved()) throw new Error(`Invalid solution for ${id}`);
  mkdirSync(join(output, id), { recursive: true });
  writeFileSync(join(output, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
