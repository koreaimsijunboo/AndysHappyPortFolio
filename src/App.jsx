import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Hobbies from './pages/Hobbies'
import Learning from './pages/Learning'
import School from './pages/School'
import Programming from './pages/Programming'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/school"
          element={<School />}
        />

        <Route
          path="/hobbies"
          element={<Hobbies />}
        />

        <Route
          path="/learning"
          element={<Learning />}
        />

        <Route
          path="/programming"
          element={<Programming />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App