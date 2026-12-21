// Uygulamadaki bütün butonların ortak görünümü.
// variant: "primary" (siyah dolgulu ana buton) veya "secondary" (beyaz, siyah çerçeveli).
export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  onClick,
  className = "",
}) {
  const baseStyle =
    "cursor-pointer border px-4 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyle =
    variant === "secondary"
      ? "border-black bg-white text-black hover:bg-gray-100"
      : "border-black bg-black text-white hover:bg-gray-800";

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
