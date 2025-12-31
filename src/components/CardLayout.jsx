export default function CardLayout({ title, text, onNext, onClose, isLast }) {
  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-pink-200 via-purple-200 to-yellow-100
      bg-[length:200%_200%] animate-gradient px-4">

      <div
        className="relative w-full max-w-md
        bg-gradient-to-b from-white to-pink-50
        rounded-[32px]
        border-[6px] border-pink-400
        shadow-[0_25px_60px_rgba(0,0,0,0.25)]
        p-7 text-center"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,192,203,0.15) 0, rgba(255,192,203,0.15) 10px, transparent 10px, transparent 20px)"
        }}
      >
        {/* Stickers */}
        <div className="absolute -top-5 -left-4 text-4xl rotate-[-15deg]">🎀</div>
        <div className="absolute -top-5 -right-4 text-4xl rotate-[15deg]">✨</div>
        <div className="absolute -bottom-5 left-6 text-3xl">🌸</div>
        <div className="absolute -bottom-5 right-6 text-3xl">🧸</div>

        {/* Title */}
        {title && (
          <h1 className="font-['Pacifico'] text-3xl text-pink-600 mb-4">
            {title}
          </h1>
        )}

        <div className="w-20 h-1 bg-pink-300 mx-auto rounded-full mb-4"></div>

        {/* Content */}
        <p className="font-['Comic_Neue'] whitespace-pre-line
          text-lg leading-relaxed text-gray-700 mb-6">
          {text}
        </p>

        {/* Buttons */}
        {!isLast && onNext && (
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-pink-500 to-purple-500
            text-white px-8 py-3 rounded-full
            shadow-lg hover:scale-110 transition-all"
          >
            Next 💖
          </button>
        )}

        {isLast && onClose && (
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-purple-500 to-pink-500
            text-white px-8 py-3 rounded-full
            shadow-lg hover:scale-110 transition-all"
          >
            Close 💌
          </button>
        )}

        <div className="mt-6 text-sm text-gray-500">
          💕 Made with love
        </div>
      </div>
    </div>
  );
}
