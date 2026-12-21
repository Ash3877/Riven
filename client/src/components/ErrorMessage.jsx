// Hata mesajını renkle değil, kalın yazı ve siyah çerçeveyle gösterir.
export default function ErrorMessage({ message }) {
  // Hata yoksa ekranda boş kutu çizmemek için null döneriz.
  if (!message) {
    return null;
  }

  return (
    <p role="alert" className="border-2 border-black bg-white p-3 text-sm font-bold text-black">
      {message}
    </p>
  );
}
