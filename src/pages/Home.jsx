import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Home() {
  return (
    <div className="min-h-screen text-white">

      <Navbar />

      <section
        className="
          relative
          flex
          flex-col
          items-center
          justify-center
          text-center
          min-h-screen
          px-6
        "
      >

        <div
          className="
            absolute
            w-[500px]
            h-[500px]
            bg-blue-500/10
            blur-[140px]
            rounded-full
          "
        />

        <img
          src="/images/profile/my-photo.png"
          alt="profile"
          className="
            relative
            w-56
            h-56
            object-cover
            rounded-full
            border
            border-white/20
            shadow-[0_0_50px_rgba(255,255,255,0.15)]
          "
        />

        <h1
          className="
            relative
            text-7xl
            md:text-8xl
            font-black
            mt-10
            tracking-tight
          "
        >
          ANDY
        </h1>

        <p
          className="
            relative
            mt-6
            text-2xl
            md:text-3xl
            text-zinc-300
            font-light
          "
        >
          피할수 없으면 즐겨라
        </p>

        <p
          className="
            relative
            mt-8
            max-w-2xl
            text-zinc-500
            text-lg
            leading-relaxed
          "
        >
          Student Developer • Creative Builder • Future Engineer
        </p>

        <div className="relative flex gap-6 mt-14 flex-wrap justify-center">

          <Link
            to="/hobbies"
            className="
              px-8
              py-4
              rounded-full
              bg-white
              text-black
              font-semibold
              hover:scale-105
              transition
            "
          >
            Hobbies
          </Link>

          <Link
            to="/learning"
            className="
              px-8
              py-4
              rounded-full
              border
              border-white/20
              bg-white/5
              backdrop-blur-xl
              hover:bg-white/10
              transition
            "
          >
            Learning
          </Link>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">

        <div className="grid md:grid-cols-3 gap-8">

          {/* SCHOOL */}

          <Link
            to="/School"
            className="
              block
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/70
              backdrop-blur-xl
              hover:scale-[1.02]
              hover:-translate-y-2
              hover:border-white/20
              hover:shadow-[0_0_50px_rgba(255,255,255,0.08)]
              transition
              duration-500
            "
          >

            <img
              src="/images/home/school.jpeg"
              alt="school"
              className="
                w-full
                h-64
                object-cover
              "
            />

            <div className="p-10">

              <h2 className="text-4xl font-bold mb-6">
                School Life
              </h2>

              <p className="text-zinc-400 leading-relaxed">
                Learning programming, creative problem solving,
                AI technology, and communication through school
                projects and experiences.
              </p>

            </div>

          </Link>

          {/* HOBBIES */}

          <Link
            to="/hobbies"
            className="
              block
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/70
              backdrop-blur-xl
              hover:scale-[1.02]
              hover:-translate-y-2
              hover:border-white/20
              hover:shadow-[0_0_50px_rgba(255,255,255,0.08)]
              transition
              duration-500
            "
          >

            <img
              src="/images/home/hobbies.png"
              alt="hobbies"
              className="
                w-full
                h-64
                object-cover
              "
            />

            <div className="p-10">

              <h2 className="text-4xl font-bold mb-6">
                Hobbies
              </h2>

              <p className="text-zinc-400 leading-relaxed">
                Skiing, golf, gaming, and technology inspire
                creativity and focus in my daily life.
              </p>

            </div>

          </Link>

          {/* PROGRAMMING */}

          <Link
            to="/Programming"
            className="
              block
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/70
              backdrop-blur-xl
              hover:scale-[1.02]
              hover:-translate-y-2
              hover:border-white/20
              hover:shadow-[0_0_50px_rgba(255,255,255,0.08)]
              transition
              duration-500
            "
          >

            <img
              src="/images/home/programming.png"
              alt="programming"
              className="
                w-full
                h-64
                object-cover
              "
            />

            <div className="p-10">

              <h2 className="text-4xl font-bold mb-6">
                Programming
              </h2>

              <p className="text-zinc-400 leading-relaxed">
                Building creative coding projects with Python,
                React, and experimental technology ideas.
              </p>

            </div>

          </Link>

        </div>

      </section>

    </div>
  )
}

export default Home