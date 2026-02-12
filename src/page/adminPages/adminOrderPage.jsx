import axios from "axios"
import { useEffect, useState } from "react"
import Pagination from "../../components/pagination"
import { FaWindowClose } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function AdminOrderPage(){
    const [isLoading, setIsLoading ] = useState(true)
    const navigate = useNavigate()
    const [orderList, setOrderList] = useState([])
    const [ page, setPage ] = useState(1)
    const [ totalPages, setTotalPage ] = useState(0)
    const [ limit, setLimit ] = useState(5)
    const [ popupVisible, setPopupVisible ] = useState(false)
    const [ clickedOrder, setClickedOrder ] = useState(null)
    const [orderStatus, setOrderStatus ] = useState("pending")
    const [ note, setNote ] = useState("")

    useEffect(()=>{
       try{  
        if(isLoading){
            axios.get(import.meta.env.VITE_BACKEND_URL+"/api/order/get/"+page+"/"+limit,{
                headers:{
                    Authorization:"Bearer "+localStorage.getItem("token")
                }
            }).then(
                (res)=>{
                    setOrderList(res.data.orders)
                    setTotalPage(res.data.totalPages)
                    setIsLoading(false)
                    console.log(res.data)
                }
            ).catch((error)=>{
                console.error(error)
            }
            )
        }}catch{
            if(token == null){
                toast.error("Please login as an admin")
                navigate("/login")
            }
        }
    },[isLoading, page, limit]
)

    return(
        <div className="w-full h-full p-6 bg-gray-100">
            <table className="overflow-x-auto rounded-lg shadow">
                <thead className="bg-gray-800 text-white">
                    <tr>
                        <td className="px-4 py-3 text-sm font-semibold" >Order ID</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Email</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Name</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Address</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Phone number</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Status</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Date</td>
                        <td className="px-4 py-3 text-sm font-semibold" >Total</td>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {orderList.map(
                        (order, index)=>{ 
                            return(
                              <tr key={order.orderId} className=" hover:bg-blue-300 cursor-pointer" onClick={()=>{
                                setClickedOrder(order)

                                // ✅ FIX: set initial values when popup opens
                                setOrderStatus(order.status)
                                setNote(order.note || "")

                                setPopupVisible(true)
                              }}>
                                <td className=" px-4 py-2 text-sm" >{order.orderId}</td>
                                <td className=" px-4 py-2 text-sm" >{order.email}</td>
                                <td className=" px-4 py-2 text-sm" >{order.firstName+" "+order.lastName}</td>
                                <td className=" px-4 py-2 text-sm" >{order.address}</td>
                                <td className=" px-4 py-2 text-sm" >{order.phoneNumber}</td>
                                <td className=" px-4 py-2 text-sm" >{order.status}</td>
                                <td className=" px-4 py-2 text-sm" >{new Date(order.date).toLocaleDateString("en-GB",{timeZone:"Asia/Colombo", day:"2-digit", month:"2-digit", year:"numeric"})}</td>
                                <td className=" px-4 py-2 text-sm font-semibold text-right" >{Number(order.total).toLocaleString("en-US", {minimumFractionDigits: 2 , maximumFractionDigits : 2})}</td>
                            </tr>
                            )
                        }
                    )}
                </tbody>
            </table>

            {
                popupVisible && clickedOrder && (   // ✅ FIX: prevent null crash
                    <div className=" fixed top-0 left-0 bg-black/70 w-full h-full flex items-center justify-center">
                        <div className="w-110 h-135 bg-white relative">

                            {/* ✅ FIX: Safe comparison */}
                            {(orderStatus !== clickedOrder.status || note !== (clickedOrder.note || "")) && 
                                <button onClick={async ()=>{
                                    setPopupVisible(false)
                                    try{
                                        await axios.put(import.meta.env.VITE_BACKEND_URL+"/api/order/update/"+clickedOrder.orderId,{
                                            status: orderStatus,
                                            note: note
                                        },
                                        {
                                            headers:{
                                                Authorization:"Bearer "+localStorage.getItem("token")
                                            }
                                        }
                                    )
                                    toast.success("Order updated successfully")
                                    setIsLoading(true);
                                    }catch(error){
                                        console.error(error)
                                        toast.error("Failed to update order")
                                    }
                                }} className="-bottom-5 -right-15 absolute w-30 h-10 font-bold p-2 text-center bg-green-400 hover:bg-black  hover:text-green-400 cursor-pointer hover:w- hover:h-11 active:translate-y-1 rounded-2xl ">
                                    Save Changes
                                </button>
                            }

                            <FaWindowClose className="absolute -right-5.5 -top-5.5 text-2xl text-red-500 hover:text-3xl cursor-pointer active:text-2xl" onClick={
                                ()=>{
                                    setPopupVisible(false)
                                }
                            }/>

                            <div className="bg-blue-300 w-full h-10 items-center justify-center flex">Order ID : {clickedOrder.orderId}</div>
                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">Status : {clickedOrder.status}</div>
                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">Name : {clickedOrder.firstName+" "+clickedOrder.lastName}</div>
                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">Phone Number : {clickedOrder.phoneNumber}</div>
                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">Address : {clickedOrder.address}</div>

                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex gap-2">
                                Status : {clickedOrder.status}
                                <select 
                                    className="border border-black p-2" 
                                    onChange={(e)=>{setOrderStatus(e.target.value)}} 
                                    value={orderStatus}
                                >
                                         <option value="pending">Pending</option>
                                         <option value="completed">Completed</option>
                                         <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">Note : {clickedOrder.note}</div>
                            <div className=" bg-gray-200 w-full h-9 items-center justify-center flex">
                                Date : {new Date(clickedOrder.date).toLocaleDateString("en-GB",{timeZone:"Asia/Colombo", day:"2-digit", month:"2-digit", year:"numeric", hour: "2-digit",  minute: "2-digit", hour12: true})}
                            </div>

                            <p className="font-bold text-center w-full h-6 bg-gray-200">Items</p>

                            <div className="min-w-full h-40 overflow-y-auto flex-col gap-2 p-1 flex">
                                {clickedOrder.items.map((item, index)=>{
                                    return (
                                      <div key={index} className="w-full h-40 gap-2 p-1 flex border-2 border-black">
                                        <img src={item.productPic[0]} alt={item.productName} className="w-40 h-30"/>
                                        <div className="flex items-start flex-col">
                                            <span>{item.productId}</span>
                                            <span>Qty : {item.qty}</span>
                                            <span>Value of a unit : LKR.{item.ProductPrice}</span>
                                            <span>Total : LKR.{(item.ProductPrice * item.qty).toLocaleString("en-us",{ minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                      </div>
                                    )
                                })}
                            </div>

                            <div className="w-full h-8 flex items-center justify-center">
                                <textarea 
                                    value={note} 
                                    className="w-110 h-full p-2 border border-black" 
                                    placeholder="Add note about this order" 
                                    onChange={(e)=>{setNote(e.target.value)}}
                                ></textarea>
                            </div>

                            <div className=" bg-gray-300 w-full h-8 items-center justify-center flex">
                                Total value of the order : 
                                <p className="font-bold">
                                    LKR.{clickedOrder.total.toLocaleString("en-us",{ minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                        </div>
                    </div>
                )
            }

            <Pagination 
                currentPage={page} 
                totalPages={totalPages} 
                setCurrentPage={setPage} 
                setIsLoading={setIsLoading} 
            />
        </div>
    )
}

export default AdminOrderPage
