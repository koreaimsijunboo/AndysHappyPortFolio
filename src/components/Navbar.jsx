import { Link } from 'react-router-dom'

function Navbar() {
  return (

    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-xl font-bold tracking-wide">
          ANDY
        </h1>

        <div className="flex gap-8 text-sm text-zinc-300">

          <Link
            to="/"
            className="hover:text-white transition"
          >
            Home
          </Link>

          <Link
            to="/school"
            className="hover:text-white transition"
          >
            School
          </Link>

          <Link
            to="/hobbies"
            className="hover:text-white transition"
          >
            Hobbies
          </Link>

          <Link
            to="/learning"
            className="hover:text-white transition"
          >
            Learning
          </Link>

          <Link
            to="/programming"
            className="hover:text-white transition"
          >
            Programming
          </Link>

        </div>

      </div>

    </nav>
  )
}

export default Navbar