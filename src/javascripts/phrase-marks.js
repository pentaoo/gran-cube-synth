const circle = (x,y,radius) =>
  `M${x-radius} ${y}a${radius} ${radius} 0 1 1 ${radius*2} 0a${radius} ${radius} 0 1 1 ${-radius*2} 0Z`;
const ring = radius => circle(24,24,radius);

// The index matches the shared pattern. Every mark is symmetric at 90°.
export const phraseMarkPaths = [
  {stroke:ring(17),fill:ring(3)},
  {stroke:'M24 7 41 24 24 41 7 24Z'},
  {stroke:'M13 24h22 M24 13v22'},
  {stroke:ring(17)+' '+ring(7)},
  {fill:[[24,14],[34,24],[24,34],[14,24]].map(([x,y])=>circle(x,y,2.4)).join(' ')},
  {stroke:'M11 8H37Q40 8 40 11V37Q40 40 37 40H11Q8 40 8 37V11Q8 8 11 8Z',fill:ring(3)},
];
