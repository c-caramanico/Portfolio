// Draws the flat-shaded faces that project() returns.
export default function Faces({ faces }) {
  return faces.map((face, i) => (
    <polygon key={i} points={face.d} fill={face.fill} stroke={face.fill} strokeWidth="0.6" strokeLinejoin="round" />
  ));
}
