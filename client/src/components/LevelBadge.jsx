// Kullanıcının seviyesine karşılık gelen rozet SVG'sini çizer (client/public/levels/level-N.svg).
export default function LevelBadge({ level, size = 24, className = "" }) {
  // Beklenmedik bir değer gelirse 1-10 aralığında tutuyoruz.
  const safeLevel = Math.min(10, Math.max(1, Number(level) || 1));

  return (
    <img
      src={`/levels/level-${safeLevel}.svg`}
      alt={`Level ${safeLevel} badge`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 object-contain ${className}`.trim()}
    />
  );
}
