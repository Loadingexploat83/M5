export default function Article({ imgSrc, title, description }) {
  return (
    <article className="max-w-sm rounded-xl border border-white/20 shadow-lg overflow-hidden m-1.5 bg-gray-300/15 backdrop-blur-md">
      <img
        src={imgSrc}
        alt={title}
        className="w-full h-48 object-contain p-4 bg-black/20"
      />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 text-white">
          {title}
        </h2>
        <p className="text-gray-200 mb-4">
          {description}
        </p>
      </div>
    </article>
  );
}