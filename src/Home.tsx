import List from "./List"

const Banner = () => {
  return (
    <div className="flex flex-col gap-8 p-5">
      <div className="flex items-center justify-between p-5">
        <h1 className="text-4xl text-[#E3E3E3] font-extrabold">JSON_Placeholder</h1>
        <h2 className="text-xl font-bold text-[#E3E3E3]">Detail_Body</h2>
      </div>
      <List />
    </div>
  )
}

export default Banner