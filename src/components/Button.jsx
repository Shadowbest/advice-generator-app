export default function Button({ children, disabled, onClick }) {
  return (
    <button onClick={onClick} type="button" className="btn" disabled={disabled}>
      {children}
    </button>
  );
}