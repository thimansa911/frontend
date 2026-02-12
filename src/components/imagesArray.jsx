import { useState } from "react";

function ImagesArray(props){

    const [activeIndex, setActiveIndex] = useState(0)
    const Pic = props.images

    return(
        <div className="w-full h-full flex flex-col gap-2">
            
            {/* Main Image */}
            <div className="w-full flex justify-center">
                <img 
                    src={Pic[activeIndex]} 
                    className="w-full max-h-80 md:max-h-96 object-contain rounded-lg"
                />
            </div>

            {/* Thumbnails */}
            <div className="w-full flex justify-start md:justify-center items-center gap-2 overflow-x-auto">
                {
                    Pic.map(
                        (Pic, index)=>{
                            return(
                                <img 
                                    src={Pic} 
                                    key={index} 
                                    className={
                                        "w-20 h-20 md:w-24 md:h-24 object-cover cursor-pointer rounded-md shrink-0 " +
                                        (activeIndex == index ? "border-2 border-black" : "")
                                    }
                                    onClick={()=>{ setActiveIndex(index) }}
                                />
                            )             
                        }
                    )
                }
            </div>
        </div>
    )
}

export default ImagesArray;
