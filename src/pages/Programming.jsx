import Navbar from '../components/Navbar'

function Programming() {
  return (
    <div className="min-h-screen text-white">

      <Navbar />

      <div className="max-w-6xl mx-auto pt-40 px-6">

        <h1 className="text-7xl font-black mb-8">
          Programming
        </h1>

        <img
          src="/images/home/programming.png"
          alt="programming"
          className="
            w-full
            rounded-[32px]
            mb-12
          "
        />

        <p className="text-xl text-zinc-400 leading-relaxed">
          This page contains my coding projects,
          React websites,
          Python programs,
          game development,
          and technology experiments.
        </p>

      </div>

    </div>
  )
}

export default Programming