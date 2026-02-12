export default function Pagination(props){
    const {currentPage, setCurrentPage, totalPages, setPage, limit, setLimit, setIsLoading} = props
    return(
        <div className="w-full h-10 flex justify-center items-center gap-5">
            <select className="w-25 h-10 border border-gray-400 p-1 rounded-md" value={currentPage} onChange={(e)=>{
                setIsLoading(true) 
                setCurrentPage(parseInt(e.target.value))
            }}>
                {
                    Array.from({length: totalPages}, (_, index)=>(
                        <option key={index} value={index +1}>
                            Page {index +1}
                        </option>
                    ))
                }
            </select>
            <span className="text-gray-500">
                Page {currentPage} of {totalPages}
            </span>
        </div>
    )
}