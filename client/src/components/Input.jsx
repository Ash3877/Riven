// Uygulamadaki bütün metin giriş alanlarının ortak görünümü.
export default function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
  autoComplete,
  disabled = false,
  maxLength,
  className = "",
}) {
  return (
    <label className={`flex flex-col gap-1 ${className}`.trim()}>
      {label && <span className="text-sm font-medium text-text">{label}</span>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        maxLength={maxLength}
        className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-text placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none disabled:opacity-50"
      />
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </label>
  );
}
