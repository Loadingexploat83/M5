export default function Article({ imgSrc, title, description }) {
  return (
    <article className="animate-entrar rounded-xl border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-gray-500/25 backdrop-blur-md p-5 flex flex-col">
      <img
        src={imgSrc}
        alt={title}
        className="w-full h-48 object-contain p-4 bg-black/30 "
      />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 ">
          {title}
        </h2>
        <p className=" mb-4 dark:text-slate-200">
          {description}
        </p>
      </div>
    </article>
  );
}