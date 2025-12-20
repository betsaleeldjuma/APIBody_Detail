import { Route, Routes } from "react-router-dom"
import Home from './Home'
import Description from "./Description"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/" element={<Description />} />
    </Routes>
  )
}

export default App