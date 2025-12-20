import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useParams } from "react-router-dom"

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
    const id = useParams<{id: string}>();
    const idPost = id ? Number(id) : undefined;

    const {data, error, isLoading} = useQuery<Post>({queryKey: ['posts', idPost], queryFn: () => fetchData(idPost!), enabled: !!idPost})

    if(isLoading) return <h1 className="text-[#E3E3E3]">Loading...</h1>
    if(error) return <p className="text-[#E3E3E3]">An Error Occured: {error.message}</p>
    if(!data) return <p className="text-[#E3E3E3]">No items found</p>

  return (
    <div>        
        <h1>{data.title}</h1>
        <p>{data.body}</p>
    </div>
  )
}

export default Description