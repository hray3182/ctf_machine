// The printed sheet has four holes. Coordinates are local to the top-left
// corner, so turning the sheet never teleports it across the book.
export const initial = () => ({ x: 0, y: 0, marks: [0, 1, 2, 3] });
export function move(f, action) {
  const g = { ...f };
  switch (action) {
    case 'left':
      g.x = 0;
      break;
    case 'right':
      g.x = 1;
      break;
    case 'up':
      g.y = 0;
      break;
    case 'down':
      g.y = 1;
      break;
    case 'turn':
      g.marks = f.marks.map(n => [1, 3, 0, 2][n]);
      break;
    case 'flip':
      g.marks = f.marks.map(n => [1, 0, 3, 2][n]);
      break;
  }
  return g;
}
export function pins(f) {
  return f.marks.map(n => 1 + (n % 2) + f.x + 3 * (Math.floor(n / 2) + f.y));
}
export function validFilm(f) {
  return (
    !!f &&
    [0, 1].includes(f.x) &&
    [0, 1].includes(f.y) &&
    Array.isArray(f.marks) &&
    [...f.marks].sort().join(',') === '0,1,2,3' &&
    f.marks[0] + f.marks[3] === 3
  );
}
