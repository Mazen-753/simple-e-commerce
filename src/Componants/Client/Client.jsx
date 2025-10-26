import { FaRegUser } from "react-icons/fa6";
import SectionTitle from "../SectionTitle/SectionTitle";
import Slider from "react-slick";

const Client = () => {
  const clientSays = [
    {
      id: 1,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50",
      name: "John Doe",
      position: "CEO, Company",
    },
    {
      id: 2,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50",
      name: "John Doe",
      position: "CEO, Company",
    },
    {
      id: 3,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50",
      name: "John Doe",
      position: "CEO, Company",
    },
    {
      id: 4,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50 Lorem ipsum dolor sit amet, consectetur adipiscing elit. In urna, sit amet eget. lorem50",
      name: "John Doe",
      position: "CEO, Company",
    },
  ];

  const settings = {
    dots2: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 3,
  };

  return (
    <div className="lg:container mx-auto">
      <SectionTitle
        title="What is Client Says About Us"
        mb="mb-11"
      ></SectionTitle>

      <div className="slider-container features_slider w-full h-full ">
        <Slider {...settings}>
          {clientSays?.map((client, index) => (
            <div
              key={index}
            >
              <div className="p-12 border border-[#e1e1e3] rounded-lg mx-3">
                <p className="text-2xl mb-4 text-[#636270] font-inter font-normal client_say_description">
                  {client?.description}
                </p>
                <div className="flex items-center gap-5 mt-6">
                  <h4>
                    <FaRegUser size="2.5rem" />
                  </h4>
                  <div>
                    <h4 className="text-2xl text-[#272343] font-inter font-medium capitalize mb-1.5">
                      {client?.name}
                    </h4>
                    <p className="text-base text-[#9a9caa] font-inter capitalize font-normal">
                      {client?.position}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Client;
