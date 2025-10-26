import { AiOutlineYoutube } from "react-icons/ai";
import { BiCreditCard } from "react-icons/bi";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import { GiBanknote } from "react-icons/gi";
import { LuFacebook } from "react-icons/lu";
import { PiArmchairLight } from "react-icons/pi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <div className="footer_top mx-h-[343px] w-full border-t border-b border-[#e1e3e5] pt-20 pb-[60px] ">
        <div className="lg:container mx-auto">
          <div className="grid grid-cols-4">
            <div>
              {/* logo */}
              <div className="logo_wrapper mb-7">
                <Link
                  to="/"
                  className="text-3xl text-black font-inter font-medium capitalize flex items-center gap-2"
                >
                  <PiArmchairLight size="2rem" color="#029fae" />
                  Comforty
                </Link>
              </div>

              <p className="text-base text-[#272343] font-inter font-normal mb-4 max-w-[350px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Temporibus repellat vero nulla! Quibusdam, reiciendis maiores
                fugiat atque aliquam molestiae vero?
              </p>

              <div>
                <Link className="p-3 rounded-full border-[#007580] inline-block border-[1px]">
                  <LuFacebook size="1.3rem" className="hover:text-[#007580]"/>
                </Link>
                <Link className="p-3 inline-block ">
                  <FaXTwitter size="1.3rem" className="hover:text-[#007580]"/>
                </Link>
                <Link className="p-3 inline-block ">
                  <FaInstagram size="1.3rem" className="hover:text-[#007580]"/>
                </Link>
                <Link className="p-3 inline-block ">
                  <AiOutlineYoutube size="1.3rem" className="hover:text-[#007580]" />
                </Link>
              </div>
            </div>

            {/*  */}
            <div className="footer_wrapper">
              <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">
                Categorie
              </h3>
              <ul className="space-y-2 mt-4">
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    Sofa
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    armchair
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    wing chair
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    desk chair
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    wooden chair
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    park bench
                  </Link>
                </li>
              </ul>
            </div>

            {/*  */}
            <div className="footer_wrapper">
              <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">
                Suppoer
              </h3>
              <ul className="space-y-2 mt-4">
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    help & support
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    tearms & condition
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    privacy policy
                  </Link>
                </li>
                <li>
                  <Link className="text-base text-[#272343] font-inter font-normal capitalize">
                    Help
                  </Link>
                </li>
              </ul>
            </div>

            {/* newsletter */}
            <div className="newsletter">
              <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">
                newsletter
              </h3>
              <form
                action="#"
                className="max-w-[424px] w-full flex items-center gap-2 mt-5"
              >
                <input
                  type="email"
                  placeholder="Your Email .."
                  className="max-w-[285px] w-full h-[46px] border-[#e1e3e5] border rounded-lg pl-2"
                />
                <button
                  type="submit"
                  className="text-base text-white font-semibold capitalize w-[127px] h-[46px] bg-[#007580] rounded-lg cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="footer_bottom w-full h-[75px] flex items-center justify-center">
        <div className="lg:container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base text-[#9a9caa] font-normal font-inter">
                @ 2025 Develop & Coding{" "}
                <span className="text-[#272343]">Mazen Elsheiry</span>
              </p>
            </div>
            <div className="flex items-center gap-3.5">
              <p className="flex items-center gap-2 text-[#9a9caa] text-xl">
                Bank Note <GiBanknote size="1.5rem" />
              </p>

              <p className="flex items-center gap-2 text-[#9a9caa] text-xl">
                Credit Card <BiCreditCard size="1.5rem" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
