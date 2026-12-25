// Draws the flat-shaded faces that project() returns, far to near.
export default function Faces({ faces }) {
  return faces.map((face, i) => (
    <polygon
      key={i}
      data-face={i}
      points={face.d}
      fill={face.fill}
      stroke={face.fill}
      strokeWidth="0.6"
      strokeLinejoin="round"
    />
  ));
}
