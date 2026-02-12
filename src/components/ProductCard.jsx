import { Link } from "react-router-dom"

function ProductCard(props){
    const product = props.product
    return(
        <Link 
            to={"/overview/"+product.productId} 
            className="w-40 sm:w-50 md:w-52 lg:w-60 h-auto shrink-0 overflow-hidden hover:shadow-2xl hover:shadow-black bg-white rounded-lg"
        >
            {/* Product Image */}
            <div className="w-full h-36 sm:h-46 md:h-52 lg:h-56">
                <img src={product.productPic[0]} className="w-full h-full object-cover"/>
            </div>

            {/* Product Details */}
            <div className="w-full flex flex-col items-center justify-center p-1 gap-1 bg-white">
                <h1 className="text-sm md:text-base lg:text-lg text-center">{product.productName}</h1>

                {
                    product.productPrice < product.productLabelPrice?
                    <div className="flex flex-col items-center">
                        <span className="text-sm md:text-base font-semibold">LKR.{product.productPrice}</span>
                        <span className="line-through text-xs md:text-sm text-gray-500">LKR.{product.productLabelPrice}</span>
                    </div>
                    :
                    <div>
                        <span className="text-sm md:text-base font-semibold">LKR.{product.productLabelPrice}</span>
                    </div>
                }
            </div>
        </Link>
    )
}

export default ProductCard;
