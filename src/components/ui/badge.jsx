export function Badge({ className = "", children, ...props }) {
  return (
    <span
      className={`inline-flex items-center rounded-full text-sm font-medium ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
