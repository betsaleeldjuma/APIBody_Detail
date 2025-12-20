import { Navigate, Route, Routes } from "react-router-dom"
import Posts from './Posts'
import Description from "./Description"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/posts" />} />
      <Route path="/posts" element={<Posts />} />
      <Route path="/posts/:id" element={<Description />} />
    </Routes>
  )
}

export default App