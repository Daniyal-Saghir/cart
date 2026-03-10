export default function Square({ value, onClick }) {
  const colorClass = value === 'X' ? 'x-move' : 'o-move';
  return (
    <button className={`square ${colorClass}`} onClick={onClick}>
      {value}
    </button>
  );
}