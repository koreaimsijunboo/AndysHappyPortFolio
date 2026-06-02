import Navbar from '../components/Navbar'

function School() {
  return (
    <div className="min-h-screen text-white">

      <Navbar />

      <div className="max-w-6xl mx-auto pt-40 px-6">

        <h1 className="text-7xl font-black mb-8">
          School Life
        </h1>

        <img
          src="/images/home/school.jpeg"
          alt="school"
          className="
            w-full
            rounded-[32px]
            mb-12
          "
        />

        <p className="text-xl text-zinc-400 leading-relaxed">
          This page introduces my school life,
          projects, presentations,
          teamwork experiences,
          and learning journey.
        </p>

      </div>

    </div>
  )
}

export default School