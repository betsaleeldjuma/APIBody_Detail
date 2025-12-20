import { useQuery } from "@tanstack/react-query"
import axios from "axios"

const fetchData = async() => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')

    return response.data
}

const List = () => {
    const {data, error, isLoading} = useQuery({queryKey: ['posts'], queryFn: fetchData})

    if(isLoading) return <h1>Loading...</h1>
    if(error) return <p>An Error Occured: {error.message}</p>
    if(data.length === 0) return <p>No items found</p>

    const dataAPI = JSON.stringify(data, ["id", "title", "body"], 2)

  return (
    <div>
        {dataAPI}
    </div>
  )
}

export default List