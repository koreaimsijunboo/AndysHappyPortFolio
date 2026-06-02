function InfoCard({ title, image, description }) {
  return (

    <div
      className="
        group
        relative
        overflow-hidden
        rounded-[32px]
        bg-zinc-900/70
        border border-white/10
        backdrop-blur-xl
        hover:scale-[1.02]
        hover:border-white/20
        transition
        duration-500
        shadow-[0_0_50px_rgba(255,255,255,0.03)]
      "
    >

      <img
        src={image}
        alt={title}
        className="
          w-full
          h-72
          object-cover
          group-hover:scale-105
          transition
          duration-700
        "
      />

      <div className="p-8">

        <h2 className="text-3xl font-bold mb-4">
          {title}
        </h2>

        <p className="text-zinc-400 leading-relaxed">
          {description}
        </p>

      </div>

    </div>
  )
}

export default InfoCard