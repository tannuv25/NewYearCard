export default function Envelope({ onOpen }) {
  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-pink-200 via-purple-200 to-yellow-100">

      <div
        onClick={onOpen}
        className="cursor-pointer bg-white w-72 h-44 rounded-xl
        border-4 border-pink-400 shadow-2xl
        flex flex-col items-center justify-center
        hover:scale-110 transition-all duration-300"
      >
        <div className="text-5xl mb-2">💌</div>
        <p className="font-bold text-pink-600">
          Tap to Open Card
        </p>
      </div>

    </div>
  );
}
