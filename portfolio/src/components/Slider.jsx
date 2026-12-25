export default function Slider({ id, label, min, max, value, onChange, unit = '°' }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-[15px] text-[#d4d5d8]">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={`${value}${unit}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="m-0 h-11 w-full cursor-pointer accent-lime [color-scheme:dark]"
      />
    </div>
  );
}
