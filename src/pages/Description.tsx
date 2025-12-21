import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useParams } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"

interface Post {
    id: number,
    title: string,
    body: string
}

const fetchData = async (id: number) => {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)

    return response.data
}

const Description = () => {
    const { id } = useParams<{ id: string }>();
    const idPost = id ? Number(id) : undefined;

    const {data, error, isLoading} = useQuery<Post>({queryKey: ['posts', idPost], queryFn: () => fetchData(idPost!), enabled: !!idPost})

    if(isLoading) return <h1 className="text-[#E3E3E3]">Loading...</h1>
    if(error) return <p className="text-[#E3E3E3]">An Error Occured</p>
    if(!data) return <p className="text-[#E3E3E3]">No items found</p>

  return (
    <div>     
        <Header />
        <div className="flex flex-col justify-center items-center bg-[#234C6A] gap-8 p-10 h-screen">
          <h1 className="text-2xl lg:text-4xl font-extrabold text-[#E3E3E3] uppercase text-center">{data.title}</h1>
          <p className="text-4xl lg:text-5xl">{data.body}</p>
        </div>  
        <Footer /> 
    </div>
  )
}

export default Description