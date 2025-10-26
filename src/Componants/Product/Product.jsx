import { useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { IoCartOutline } from "react-icons/io5";

const Product = () => {
  const [active, setActive] = useState({
    id: 0,
    product: "all",
  });

  const productTitle = [
    {
      id: 0,
      title: "all",
      product: "all",
    },
    {
      id: 1,
      title: "newest",
      product: "newest",
    },
    {
      id: 2,
      title: "trending",
      product: "trending",
    },
    {
      id: 3,
      title: "best seller",
      product: "best_seller",
    },
    {
      id: 4,
      title: "featured",
      product: "featured",
    },
  ];

  const products = [
    {
      title: "library stool",
      status: "New",
      price: "$250",
      image: "/src/assets/products/product_1.png",
      currentPrice: "$200",
      product: "featured",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_2.png",
      product: "featured",
    },
    {
      title: "library stool",
      status: "New",
      price: "$250",
      image: "/src/assets/products/product_3.png",
      currentPrice: "$200",
      product: "newest",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_4.png",
      product: "newest",
    },

    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_5.png",
      product: "trending",
    },
    {
      title: "library stool",
      status: "New",
      price: "$250",
      image: "/src/assets/products/product_6.png",
      currentPrice: "$200",
      product: "trending",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_7.png",
      product: "trending",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_8.png",
      product: "trending",
    },
    {
      title: "library stool",
      status: "New",
      price: "$250",
      image: "/src/assets/products/product_1.png",
      currentPrice: "$200",
      product: "best_seller",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_2.png",
      product: "best_seller",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_3.png",
      product: "best_seller",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_5.png",
      product: "best_seller",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_6.png",
      product: "featured",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_7.png",
      product: "featured",
    },
    {
      title: "library stool Chair",
      status: "Sales",
      price: "$250",
      image: "/src/assets/products/product_8.png",
      product: "featured",
    },
  ];

  const productFilter =
    active.product === "all"
      ? products
      : products.filter((p) => p.product === active.product);

  console.log(productFilter);

  return (
    <div className="lg:container m-auto">
      <SectionTitle title="Our Product" mb="mb-11" justify="justify-center" />

      <div className="flex items-center justify-center gap-6 mb-11">
        {productTitle?.map((title, index) => (
          <button
            key={title.id}
            onClick={() =>
              setActive({
                id: title?.id,
                product: title?.product,
              })
            }
            className={`text-base font-black uppercase font-inter cursor-pointer ${
              active?.id === title?.id ? "text-[#272342]" : "text-[#9a9caa]"
            }`}
          >
            {title?.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 items-center gap-6">
        {productFilter.map((product, index) => (
          <div className="p-4" key={index}>
            <div className="feature_image mb-4 relative">
              <img
                src={product.image}
                alt={product?.title}
                className="w-full max-h-[270px] rounded-lg object-cover"
              />
              {product?.status && (
                <div className="bg-[#007580] text-white px-2 py-1 rounded-lg absolute top-3 left-3">
                  <button className="text-sm font-inter font-normal">
                    {product?.status}
                  </button>
                </div>
              )}
            </div>

            <div className="feature-content">
              <div className="flex items-center justify-between">
                <h4 className="text-base text-[#007580] capitalize font-inter font-normal mb-4">
                  {product?.title}
                </h4>
                <span className="bg-[#007580] h-11 w-11 rounded-lg flex items-center justify-center">
                  <IoCartOutline size="22px" color="white" />
                </span>
              </div>

              <div className="text-xl flex items-center gap-2 text-[#272343] font-semibold font-inter">
                {product?.price}
                <span className="text-sm text-[#9a9caa] font-inter font-normal">
                  {product?.currentPrice}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
