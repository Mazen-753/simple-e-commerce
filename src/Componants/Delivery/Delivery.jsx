import { FaPercent, FaRegClock } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";
import { GrSecure } from "react-icons/gr";

const Delivery = () =>{
    return (
        <div className="lg:container bg-white mx-auto shadow-md p-7 rounded-2xl">
            <div className="grid grid-cols-4">

                <div className="delivery-wrapper">
                    <div className="flex items-center gap-4">
                        <p><FaPercent size="2.5rem"/></p>
                        <div>
                            <h4 className="text-base text-[#272343] capitalize font-inter font-medium mb-2.5">Discount</h4>
                            <p className="text-sm text-[#9a9caa] font-inter font-normal">every week new sales</p>
                        </div>
                    </div>
                </div>
                
                <div className="delivery-wrapper">
                    <div className="flex items-center gap-4">
                        <p><FiTruck size="2.5rem"/></p>
                        <div>
                            <h4 className="text-base text-[#272343] capitalize font-inter font-medium mb-2.5">Free Delivery</h4>
                            <p className="text-sm text-[#9a9caa] font-inter font-normal">100% Free for all orders</p>
                        </div>
                    </div>
                </div>

                <div className="delivery-wrapper">
                    <div className="flex items-center gap-4">
                        <p><FaRegClock size="2.5rem"/></p>
                        <div>
                            <h4 className="text-base text-[#272343] capitalize font-inter font-medium mb-2.5">Great support 24/7</h4>
                            <p className="text-sm text-[#9a9caa] font-inter font-normal">We care Your experiance</p>
                        </div>
                    </div>
                </div>
                <div className="delivery-wrapper">
                    <div className="flex items-center gap-4">
                        <p><GrSecure size="2.5rem"/></p>
                        <div>
                            <h4 className="text-base text-[#272343] capitalize font-inter font-medium mb-2.5">Secure Payment</h4>
                            <p className="text-sm text-[#9a9caa] font-inter font-normal">100% secure Payment Method</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Delivery;