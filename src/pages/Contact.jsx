import React from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Header />

      <h1 className="text-center text-3xl p-2 font-semibold mt-3 mb-3">Contacts</h1>
      <p className="text-justify px-10 mb-10">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
        inventore placeat nemo voluptatem iure, iste asperiores quia amet sint,
        similique corrupti praesentium delectus nesciunt odit laudantium. Beatae
        repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur
        adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi
        molestias cumque ducimus fuga voluptate suscipit vel distinctio omnis
        voluptates obcaecati quidem quas iure? Facere?
      </p>

      <div className="flex flex-col md:flex-row justify-around gap-3 px-10 mb-5">
        <div className="flex items-center gap-3">
          <div className="bg-gray-300 rounded-full w-10 h-10 flex items-center justify-center">
            <FontAwesomeIcon icon={faLocationDot} />
          </div>
          <p>123 Main Street, Apt 4B, Anytown, CA 91234</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-gray-300 rounded-full w-10 h-10 flex items-center justify-center">
            <FontAwesomeIcon icon={faPhone} />
          </div>
          <p>+91 9874561230</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-gray-300 rounded-full w-10 h-10 flex items-center justify-center">
            <FontAwesomeIcon icon={faEnvelope} />
          </div>
          <p>bookstore@gmail.com</p>
        </div>
      </div>

      <div className="px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-300 flex flex-col gap-3 items-center w-full p-4 max-w-md mx-auto rounded-lg">
          <h6 className="font-semibold">Send us a Message</h6>
          <input
            type="text"
            placeholder="Name"
            className="px-3 py-1 bg-white rounded-md w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          <input
            type="text"
            placeholder="Email ID"
            className="px-3 py-1 bg-white rounded-md w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          <textarea
            placeholder="Message"
            rows="4"
            className="w-full px-3 py-1 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />

          <button className="bg-gray-900 hover:bg-gray-950 cursor-pointer text-white w-full py-2 rounded-md flex items-center justify-center gap-2">
            Send <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
        <div className="w-full h-64 md:h-auto rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31431.07544916774!2d76.29152170908182!3d10.026394725721016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080da53444d5e9%3A0xb46c57c6b1bc9aff!2sEdappally%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1769408206088!5m2!1sen!2sin"
            width="450"
            height="350"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Contact;
