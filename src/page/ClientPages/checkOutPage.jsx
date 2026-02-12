import { useState , useEffect } from "react";
import { BiPlus } from "react-icons/bi";
import { FaDeleteLeft, FaMinus } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

export default function CartPage() {
  const location = useLocation();
  const [cart, setCart] = useState(location.state?.item || []);
  const [user, setUser] = useState(null)
  const [firstName , setFirstName ] = useState("")
  const [lastName, setLastName ] = useState("")
  const [address , setAddress] = useState("")
  const [phoneNumber, setPhoneNumber ] = useState("")
  const navigate = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem("token")
    if(!token){
      toast.error("Please log in to place an order")
      navigate("/login")
    }else{
      axios.get(import.meta.env.VITE_BACKEND_URL+"/api/user/userinfo",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      }).then(
        (res)=>{
          setUser(res.data.user)
          setFirstName(res.data.user.firstName)
          setLastName(res.data.user.lastName)
          setAddress(res.data.user.address)
          setPhoneNumber(res.data.user.phoneNumber)
        }
      ).catch((error)=>{
          console.error(error)
      })
    }
  },[])

  useEffect(() => {
    if (!location.state?.item || location.state.item.length === 0) {
      toast.error("Please select items to checkout");
      navigate("/");
    }
  }, []);

  async function placeOrder() {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to place an order");
      navigate("/login");
      return;
    }

    const order = {
      orderId: Date.now().toString(),
      email:user?.email,
      firstName,
      lastName,
      address,
      phoneNumber,
      items: cart.map((item) => ({
        productId: item.productId,
        qty: item.quantity,
        productName: item.name,
        productPic: [item.image],
        ProductPrice: item.price,
      })),
    };

    try {
      await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/order/create", order, {
        headers: { Authorization: "Bearer " + token },
      });

      toast.success("Order placed successfully");
      setCart([]);
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Failed to place order");
    }
  }

  function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center gap-4 bg-gray-100 p-2 md:p-6">
      
      {/* Cart Items */}
      {cart.map((item, index) => (
        <div key={item.productId} 
          className="relative w-full max-w-md sm:max-w-2xl bg-white border border-black flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg hover:shadow-2xl"
        >
          {/* Image */}
          <div className="w-full sm:w-24 h-24 sm:h-28 flex justify-center items-center">
            <img src={item.image} className="object-cover w-24 h-24 sm:w-28 sm:h-28 rounded-md" />
          </div>

          {/* Name & Price */}
          <div className="flex-1 flex flex-col items-center sm:items-start justify-center gap-1">
            <span className="font-bold text-sm sm:text-base text-center sm:text-left">{item.name}</span>
            <span className="font-semibold text-sm sm:text-base">
              LKR.{(item.price * item.quantity).toLocaleString("en-us",{minimumFractionDigits: 2, maximumFractionDigits: 2})}
            </span>
            <span className="text-sm sm:text-base">Qty : {item.quantity}</span>
          </div>

          {/* Quantity Buttons */}
          <div className="flex gap-2 items-center">
            <button onClick={() => {
                const newCart = [...cart];
                newCart[index].quantity += 1;
                setCart(newCart);
              }}
              className="active:translate-y-1 cursor-pointer rounded-full w-6 h-6 bg-black flex justify-center items-center p-1">
              <BiPlus className="text-white text-sm sm:text-base"/>
            </button>

            <button onClick={() => {
                const newCart = [...cart];
                newCart[index].quantity -= 1;
                if (newCart[index].quantity <= 0) newCart.splice(index, 1);
                setCart(newCart);
              }}
              className="active:translate-y-1 cursor-pointer rounded-full w-6 h-6 bg-black flex justify-center items-center p-1">
              <FaMinus className="text-white text-sm sm:text-base"/>
            </button>
          </div>

          {/* Delete Button */}
          <button onClick={() => {
              const newCart = [...cart];
              newCart.splice(index, 1);
              setCart(newCart);
            }}
            className="absolute top-1 right-1 sm:top-2 sm:right-2">
            <FaDeleteLeft className="text-red-500 font-bold text-xl sm:text-2xl cursor-pointer hover:scale-110 active:translate-y-1"/>
          </button>
        </div>
      ))}

      {/* User Info Inputs */}
      <div className="w-full max-w-md sm:max-w-2xl flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 justify-center">
        <input type="text" onChange={(e)=>{setFirstName(e.target.value)}} value={firstName} placeholder="First Name" className="w-full sm:w-60 h-10 p-2 border border-black rounded"/>
        <input type="text" onChange={(e)=>{setLastName(e.target.value)}} value={lastName} placeholder="Last Name" className="w-full sm:w-60 h-10 p-2 border border-black rounded"/>
        <input type="text" onChange={(e)=>{setAddress(e.target.value)}} value={address} placeholder="Address" className="w-full sm:w-60 h-10 p-2 border border-black rounded"/>
        <input type="text" onChange={(e)=>{setPhoneNumber(e.target.value)}} value={phoneNumber} placeholder="Phone Number" className="w-full sm:w-60 h-10 p-2 border border-black rounded"/>
      </div>

      {/* Total & Place Order */}
      <div className="w-full max-w-md sm:max-w-2xl bg-red-300 p-4 flex flex-col sm:flex-row justify-between items-center rounded-lg gap-2 sm:gap-0">
        <div className="font-bold text-base sm:text-xl">
          Total: LKR.{getTotal().toLocaleString("en-us",{minimumFractionDigits: 2, maximumFractionDigits: 2})}
        </div>
        <button onClick={placeOrder} className="w-full sm:w-auto h-12 px-4 sm:px-6 bg-blue-400 text-white hover:bg-white hover:text-blue-400 active:translate-y-1 rounded-2xl cursor-pointer font-semibold">
          Place Order
        </button>
      </div>

    </div>
  );
}
