import React, { useContext, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faXTwitter,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

import { faUser } from '@fortawesome/free-regular-svg-icons'
import { Link } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { AuthContext } from "../context/AuthContext";


const Header = () => {

 

  const{token, removeToken} = useContext(AuthContext)

  //  const [token, setToken] = useState('')

  // useEffect(()=>{
  //   setToken(localStorage.getItem('token'))
  // },[])



  return (
    <div>
      <div className="flex items-center justify-between p-3 md:grid md:grid-cols-3">

 
  <div className="flex items-center">
    <img
      className="w-12"
      src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png"
    />
    <h1 className="text-2xl md:hidden ms-2 font-bold">BOOK STORE</h1>
  </div>


  <div className="hidden md:flex justify-center items-center">
    <h1 className="font-bold text-2xl">BOOK STORE</h1>
  </div>

 
  <div className="flex items-center justify-end gap-3">
    
   {
    token? <Dropdown className="text-white md:hidden p-2" label={
      <>
      <img className="w-10 h-10 rounded-full" src="https://static.vecteezy.com/system/resources/thumbnails/003/337/584/small/default-avatar-photo-placeholder-profile-icon-vector.jpg"/>
      </>
    } dismissOnClick={false}>
      <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
      <DropdownItem><button onClick={removeToken}>Logout</button></DropdownItem>
    </Dropdown>: <Link
  to="/login"
  className="md:hidden inline-flex items-center gap-2 border px-2 py-2 rounded-lg hover:bg-black hover:text-white cursor-pointer"
>
  <FontAwesomeIcon icon={faUser} />
  Login
</Link>
   }

   
    <div className="hidden md:flex items-center gap-3">
      <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
      <FontAwesomeIcon icon={faXTwitter} className="text-2xl" />
      <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
      
      {
        token? <Dropdown className="text-white" label={

          <>
      <img className="w-10 h-10 rounded-full" src="https://static.vecteezy.com/system/resources/thumbnails/003/337/584/small/default-avatar-photo-placeholder-profile-icon-vector.jpg"/>
      </>
        } dismissOnClick={false}>
      <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
      <DropdownItem><button onClick={removeToken}>Logout</button></DropdownItem>

    </Dropdown>:<button className="border px-2 py-2 rounded-lg hover:bg-black hover:text-white cursor-pointer">
        <Link to={'/login'}><FontAwesomeIcon icon={faUser} /> Login</Link>
      </button>
      }
      
    </div>
  </div>

</div>

      <div className="bg-gray-900 p-3">
        <ul className="text-white flex justify-center gap-10 font-bold">
            <li><Link to={'/'}>Home</Link></li>
            <li><Link to={'/books'}>Books</Link></li>
            <li><Link to={'/Contact'}>Contact</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
