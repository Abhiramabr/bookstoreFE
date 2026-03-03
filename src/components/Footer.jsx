import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faXTwitter,
  faFacebookF,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <div>
      <div className="bg-gray-900 text-white grid grid-cols-1 md:grid-cols-3 px-10 md:gap-10 py-10 md:place-items-center">
        <div>
          <h6 className="text-xl">ABOUT US</h6>

          <p className="text-justify mt-7">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate
            dolorem veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo
            itaque necessitatibus quas nobis, illum voluptate, pariatur
            recusandae alias harum!
          </p>
        </div>

        <div className="mt-10 md:mt-0">
          <h6 className="mb-4">NEWSLETTER</h6>
          <p className="mb-4">Stay updated with our latest trends</p>
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Email ID"
              className="px-3 py-2 bg-white text-gray-700"
            />
            <div className="bg-yellow-500 px-3 py-2">
              <button className="cursor-pointer">
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <h6>FOLLOW US</h6>
          <p className="mt-5">Let us be social</p>
          <div className="flex gap-4 text-white  mt-5">
            <FontAwesomeIcon
              icon={faInstagram}
              className="cursor-pointer hover:text-gray-400"
            />
            <FontAwesomeIcon
              icon={faXTwitter}
              className="cursor-pointer hover:text-gray-400"
            />
            <FontAwesomeIcon
              icon={faFacebookF}
              className="cursor-pointer hover:text-gray-400"
            />
            <FontAwesomeIcon
              icon={faLinkedinIn}
              className="cursor-pointer hover:text-gray-400"
            />
          </div>
        </div>
      </div>

      <div className="bg-black text-white text-sm text-center p-3">
        <p>
          Copyright © 2026 All rights reserved | This website is made with{" "}
          <FontAwesomeIcon className="text-yellow-500" icon={faHeart} /> by
          Abhiram{" "}
        </p>
      </div>
    </div>
  );
};

export default Footer;
