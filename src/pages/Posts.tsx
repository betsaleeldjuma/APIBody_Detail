import Header from "../components/Header"
import Footer from "../components/Footer"
import List from "../components/List"

const Posts = () => {
  return (
    <div className="flex flex-col gap-8 p-5">
      <Header />
      <List />
      <Footer />
    </div>
  )
}

export default Posts