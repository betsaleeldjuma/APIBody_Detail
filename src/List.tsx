import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react"

interface Posts {
    id: number,
    title: string,
    body: string
}

const fetchData = async() => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')

    return response.data
}

const List = () => {
    const [isOpenBody, setIsOpenBody] = useState(false)
    const {data, error, isLoading} = useQuery({queryKey: ['posts'], queryFn: fetchData})

    if(isLoading) return <h1>Loading...</h1>
    if(error) return <p>An Error Occured: {error.message}</p>
    if(data.length === 0) return <p>No items found</p>

  return (
    <div>
        {data.map((post: Posts) => <div key={post.id}>
                <h1 className="text-xl font-bold">{post.title}</h1>
                <button className="underline text-blue-700" onClick={() => setIsOpenBody(!isOpenBody)}>View description</button>
                {isOpenBody && <p>{post.body}</p>}
            </div>)}
    </div>
  )
}

export default List