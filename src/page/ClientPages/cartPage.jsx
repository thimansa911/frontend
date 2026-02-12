import { useState } from "react"
import { AddToCart, GetCart, GetTotal } from "../../utils/cart"
import { BiPlus } from "react-icons/bi"
import { FaDeleteLeft, FaMinus } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage(){

    const navigate = useNavigate();
    const [ cart , setCart ] = useState(GetCart())

    return(
        <div className="w-full min-h-screen flex flex-col items-center gap-4 bg-gray-100 p-2 md:p-6">

            {/* Cart Items */}
            {
                cart.map(
                    (item)=>{
                        return(
                            <div key={item.productId} 
                                className="relative w-full max-w-md md:max-w-2xl bg-white border border-black flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg hover:shadow-2xl"
                            >
                                {/* Image */}
                                <img src={item.image} className="object-cover h-24 w-24 sm:h-28 sm:w-28 rounded-md" /> 

                                {/* Name and Price */}
                                <div className="flex flex-col justify-center items-center sm:items-start gap-1 sm:gap-2 flex-1">
                                    <span className="font-bold text-sm sm:text-base">{item.name}</span>
                                    <span className="font-semibold text-sm sm:text-base">
                                        LKR.{(item.price * item.quantity).toLocaleString("en-us", {minimumFractionDigits: 2 , maximumFractionDigits : 2})}
                                    </span>
                                    <span className="text-sm sm:text-base">Qty : {item.quantity}</span>
                                </div>

                                {/* Quantity Buttons */}
                                <div className="flex gap-2 items-center">
                                    <button onClick={()=>{
                                        AddToCart(item, 1)
                                        setCart(GetCart())
                                    }} className="active:translate-y-1 cursor-pointer rounded-full w-6 h-6 bg-black flex justify-center items-center p-1">
                                        <BiPlus className="text-white text-sm sm:text-base"/>
                                    </button>
                                    <button onClick={()=>{
                                        AddToCart(item, -1)
                                        setCart(GetCart())
                                    }} className="active:translate-y-1 cursor-pointer rounded-full w-6 h-6 bg-black flex justify-center items-center p-1">
                                        <FaMinus className="text-white text-sm sm:text-base"/>
                                    </button>
                                </div>

                                {/* Delete Button */}
                                <button onClick={()=>{
                                    AddToCart(item, -item.quantity);
                                    setCart(GetCart())
                                }} className="absolute top-1 right-1 sm:top-2 sm:right-2">
                                    <FaDeleteLeft className="text-red-500 font-bold text-xl sm:text-2xl cursor-pointer hover:scale-110 active:translate-y-1"/>
                                </button>

                            </div>
                        )
                    }
                )
            }

            {/* Total & Checkout */}
            <div className="w-full max-w-md md:max-w-2xl bg-red-300 p-4 flex flex-col sm:flex-row justify-between items-center rounded-lg relative">
                <span className="font-bold text-base sm:text-xl">Total : LKR.{GetTotal().toLocaleString("en-us",{minimumFractionDigits: 2 , maximumFractionDigits: 2})}</span>

                <button className="mt-2 sm:mt-0 rounded-2xl cursor-pointer active:translate-y-1 px-4 py-2 sm:px-6 sm:py-3 bg-blue-400 hover:bg-white hover:text-blue-400 text-white font-semibold"
                    onClick={()=>{
                        navigate("/checkout", {state:{ item : cart}})
                    }}
                >
                    Place Order
                </button>
            </div>

        </div>
    )
}
