import { Routes, Route } from "react-router-dom"
import BirthdayQuest from "./pages/BirthdayQuest"
import NotFound from "./pages/NotFound"

function App() {

  return (
    <>
      <Routes>
        <Route
          path="/gift/:personId"
          element={<BirthdayQuest/>}
        />

        <Route
          path="*"
          element={<NotFound/>}
        />
      </Routes>
    </>
  )
}

export default App
