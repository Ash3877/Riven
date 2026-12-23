import { useEffect, useRef } from "react";

// Kutlama animasyonunun toplam süresi (milisaniye).
const CELEBRATION_MS = 2000;

// Konfeti parçalarının yatay konumları, gecikmeleri, süreleri ve tema renkleri sabit tanımlıdır.
const CONFETTI_PIECES = [
  { left: "6%", delay: "0s", duration: "1.6s", color: "bg-accent" },
  { left: "12%", delay: "0.18s", duration: "1.75s", color: "bg-success" },
  { left: "18%", delay: "0.08s", duration: "1.55s", color: "bg-text" },
  { left: "24%", delay: "0.28s", duration: "1.65s", color: "bg-accent-hover" },
  { left: "30%", delay: "0.04s", duration: "1.8s", color: "bg-success" },
  { left: "36%", delay: "0.22s", duration: "1.6s", color: "bg-accent" },
  { left: "42%", delay: "0.12s", duration: "1.7s", color: "bg-text" },
  { left: "48%", delay: "0.3s", duration: "1.55s", color: "bg-success" },
  { left: "54%", delay: "0.06s", duration: "1.75s", color: "bg-accent" },
  { left: "60%", delay: "0.24s", duration: "1.65s", color: "bg-text" },
  { left: "66%", delay: "0.1s", duration: "1.8s", color: "bg-success" },
  { left: "72%", delay: "0.26s", duration: "1.6s", color: "bg-accent-hover" },
  { left: "78%", delay: "0.14s", duration: "1.7s", color: "bg-accent" },
  { left: "84%", delay: "0.02s", duration: "1.6s", color: "bg-success" },
  { left: "90%", delay: "0.2s", duration: "1.75s", color: "bg-text" },
  { left: "95%", delay: "0.16s", duration: "1.65s", color: "bg-accent" },
];

// Günün bütün görevleri tamamlanınca ~2 saniyelik saf CSS kutlama efekti çizer.
export default function Celebration({ show, onDone }) {
  // Üst bileşen yeniden çizilse bile 2 saniyelik zamanlayıcı sıfırlanmasın diye onDone ref'te tutulur.
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!show) {
      return;
    }

    const timer = setTimeout(() => {
      if (onDoneRef.current) {
        onDoneRef.current();
      }
    }, CELEBRATION_MS);

    // Bileşen erken kapanırsa zamanlayıcıyı temizliyoruz.
    return () => clearTimeout(timer);
  }, [show]);

  if (!show) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="flex justify-center px-4 pt-16">
        <div className="celebration-banner rounded-lg border border-success bg-surface px-5 py-3 text-center shadow-lg">
          <p className="text-sm font-bold text-success">All tasks done for today!</p>
        </div>
      </div>

      {CONFETTI_PIECES.map((piece, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
          className={`celebration-piece absolute top-0 h-3 w-2 rounded-sm ${piece.color}`}
        />
      ))}
    </div>
  );
}
