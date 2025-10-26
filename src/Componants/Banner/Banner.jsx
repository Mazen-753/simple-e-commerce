import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FaArrowRightLong } from "react-icons/fa6";

const Banner = () => {
  const products = [
    {
      id: 1,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image_1.png",
    },
    {
      id: 2,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image_1.png",
    },
    {
      id: 3,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image_1.png",
    },
    {
      id: 4,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image_1.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="lg:container">
      <div className="slider-container h-full">
        <Slider {...settings}>
          {products?.map((product) => (
            <div key={product?.id} className="banner-slider-item">
              {/* banner text */}
              <div className="banner-text w-[40%]">
                <p className="text-sm font-inter font-normal text-[#272343] uppercase">
                  {product?.subTitle}
                </p>
                <h3 className="text-6xl text-[#272343] font-inter font-bold capitalize leading-16 max-w-[631px] w-full mb-5">
                  {product?.title}
                </h3>
                <button className="max-w-[171px] w-full flex items-center justify-center gap-2 h-[52px] bg-[#029fae] rounded-xl capitalize text-white cursor-pointer">
                  Shop now <FaArrowRightLong />
                </button>
              </div>

              {/* banner image  */}
              <div className="banner-image h-full flex justify-end items-center w-[50%]">
                <img
                  src={product?.image}
                  alt={product?.title}
                  className="w-[60%] h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Banner;
