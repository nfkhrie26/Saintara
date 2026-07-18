export default function GolDarahButton({
  active,
  styleInactive = 'text-black border border-primary text-2xl font-bold px-4 py-2 rounded w-20',
  styleActive = 'bg-primary text-white text-2xl font-bold px-4 py-2 rounded w-20',
  children = '',
  className = '',
  ...props
}) {
  return (
    <button
      {...props}
      className={`${active ? styleActive : styleInactive} ${className}`}
    >
      {children}
    </button>
  );
}
