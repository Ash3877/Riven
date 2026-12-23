// Uygulamadaki bütün butonların ortak görünümü.
// variant: "primary" (accent dolgulu ana buton) veya "secondary" (surface-2 zeminli ikincil buton).
export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  onClick,
  className = "",
}) {
  const baseStyle =
    "cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyle =
    variant === "secondary"
      ? "border-line bg-surface-2 text-text hover:bg-surface"
      : "border-accent bg-accent text-text hover:border-accent-hover hover:bg-accent-hover";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyle} ${variantStyle} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
