import SectionTitle from "../SectionTitle/SectionTitle";
import React from "react";
import Slider from "react-slick";

const Categories = () => {
  const categories = [
    {
      title: "Wing Chair",
      products: "3,584 Products",
      image: "/src/assets/categories/categories_1.png",
    },
    {
      title: "Wooden Chair",
      products: "157 Products",
      image: "/src/assets/categories/categories_2.png",
    },
    {
      title: "desk Chair",
      products: "154 Products",
      image: "/src/assets/categories/categories_3.png",
    },
    {
      title: "Park Bench",
      products: "154 Products",
      image: "/src/assets/categories/categories_4.png",
    },
  ];

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 3,
    speed: 500
  };

  return (
    <div className="lg:container">
      <SectionTitle title="Top Categories" mb="mb-11"/>

      <div className="slider_container w-full h-full">
        <Slider {...settings}>
          {
            categories?.map((categorie, index) => (
                <div key={index} className="p-4 h-[424px]">
                    <div className="feature_imgae mb-4 relative">
                        <img className="w-full h-[390px] rounded-lg object-cover" src={categorie?.image} alt={categorie.title} />
                        <div className="absolute bottom-0 p-3 left-0 w-full h-[75px] bg-black/60 flex flex-col justify-center gao-2 ">
                            <h4 className="text-xl text-white font-semibold font-inter mb-2 capitalize">{categorie.title}</h4>
                            <p className="text-sm text-white capitalize font-normal font-inter">{categorie.products}</p>
                        </div>
                    </div>
                </div>
            ))
          }
        </Slider>
      </div>
    </div>
  );
};

export default Categories;
