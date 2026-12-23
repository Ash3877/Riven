// Hata mesajını danger renkli çerçeve ve kalın yazıyla gösterir.
export default function ErrorMessage({ message }) {
  // Hata yoksa ekranda boş kutu çizmemek için null döneriz.
  if (!message) {
    return null;
  }

  return (
    <p
      role="alert"
      className="rounded-lg border-2 border-danger bg-danger/10 p-3 text-sm font-bold text-danger"
    >
      {message}
    </p>
  );
}
