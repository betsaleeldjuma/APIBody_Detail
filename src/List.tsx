import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react"
import {motion} from 'framer-motion'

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
    const [isOpenPostId, setIsOpenPostId] = useState<number | null>(null)
    const {data, error, isLoading} = useQuery({queryKey: ['posts'], queryFn: fetchData})

    if(isLoading) return <h1 className="text-[#E3E3E3]">Loading...</h1>
    if(error) return <p className="text-[#E3E3E3]">An Error Occured: {error.message}</p>
    if(data.length === 0) return <p className="text-[#E3E3E3]">No items found</p>

  return (
    <div className="flex flex-col gap-8 text-[#E3E3E3]">
        {data.map((post: Posts) => <div key={post.id} className="flex justify-center gap-4">
            <motion.div className="bg-[#234C6A] shadow-lg w-[80%] p-4 rounded-sm" initial={{y: 50, scale: 0.5, opacity: 0.6}} whileHover={{scale: 1.2}} whileInView={{y: 0, scale: 1, opacity: 1}}>
                <h1 className="text-xl font-bold uppercase">{post.title}</h1>
                {isOpenPostId === post.id && <p>{post.body}</p>}
                <button className="underline text-[#456882] hover:text-[#E3E3E3]" onClick={() => setIsOpenPostId(isOpenPostId === post.id ? null : post.id)}>View description</button>
            </motion.div>
                </div>)}
    </div>
  )
}

export default List