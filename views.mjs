import { Cube, FACES } from './cube.mjs';

// Sticker normals and the right/down directions when looking at each face.
const normals = [[0,1,0], [1,0,0], [0,0,1], [0,-1,0], [-1,0,0], [0,0,-1]];
const right = [[1,0,0], [0,0,-1], [1,0,0], [1,0,0], [0,0,1], [-1,0,0]];
const down = [[0,0,1], [0,-1,0], [0,-1,0], [0,0,-1], [0,-1,0], [0,-1,0]];
const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const moveFace = (move) => Math.floor(move / 3);
const inverseMove = (move) => moveFace(move) * 3 + 2 - move % 3;

function buildRotation(cycle) {
  const rotate = (vector) => vector.map((_, axis) => vector[(axis + cycle) % 3]);
  const faces = normals.map((normal) => normals.findIndex((n) => dot(n, rotate(normal)) === 1));
  const stickers = Array.from({ length: 54 }, (_, index) => {
    const face = Math.floor(index / 9);
    const row = Math.floor(index % 9 / 3) - 1;
    const col = index % 3 - 1;
    const point = rotate(normals[face].map((v, axis) => v + col*right[face][axis] + row*down[face][axis]));
    const next = faces[face];
    return 9*next + 3*(dot(point, down[next]) + 1) + dot(point, right[next]) + 1;
  });
  const moves = Array.from({ length: 18 }, (_, move) => faces.indexOf(moveFace(move)) * 3 + move % 3);
  return { faces, stickers, moves };
}

const rotations = [0, 1, 2].map(buildRotation);

function inverseCube(cube) {
  const inverse = new Cube();
  for (let i = 0; i < 8; i++) {
    inverse.cp[cube.cp[i]] = i;
    inverse.co[cube.cp[i]] = (3 - cube.co[i]) % 3;
  }
  for (let i = 0; i < 12; i++) {
    inverse.ep[cube.ep[i]] = i;
    inverse.eo[cube.ep[i]] = cube.eo[i];
  }
  return inverse;
}

export function cubeViews(cube) {
  return [cube, inverseCube(cube)].flatMap((state, direction) => {
    const facelets = state.toFacelets();
    return rotations.map(({ faces, stickers, moves }, rotation) => {
      const rotated = new Array(54);
      for (let i = 0; i < 54; i++) rotated[stickers[i]] = FACES[faces[FACES.indexOf(facelets[i])]];
      return {
        cube: rotation === 0 ? state : Cube.fromFacelets(rotated.join('')),
        restore(path) {
          const restored = path.map((move) => moves[move]);
          return direction === 0 ? restored : restored.reverse().map(inverseMove);
        },
      };
    });
  });
}

// Each axis block has at most one turn of each of its two commuting faces.
export function simplify(moves) {
  const blocks = [];
  for (const move of moves) {
    const face = moveFace(move);
    const axis = face % 3;
    let block = blocks[blocks.length - 1];
    if (!block || block.axis !== axis) {
      block = { axis, turns: [0, 0] };
      blocks.push(block);
    }
    const side = Math.floor(face / 3);
    block.turns[side] = (block.turns[side] + move % 3 + 1) % 4;
    if (!block.turns[0] && !block.turns[1]) blocks.pop();
  }
  return blocks.flatMap(({ axis, turns }) =>
    turns.flatMap((turn, side) => turn ? [(axis + 3*side)*3 + turn - 1] : []));
}
