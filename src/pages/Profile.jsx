import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { faFontAwesome } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import { addBook, getBuyerBooks, getUserBooks, getUserDetails, updateUser } from "../Services/AllApi";
import {
  Button,
  Checkbox,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import { Textarea } from "flowbite-react";
import { toast } from "react-toastify";
import { BaseUrl } from "../Services/BaseURL";

const Profile = () => {

  const[currentPswd, setCurrentPswd] = useState('')
  const[currentPswdInput, setCurrentPswdInput] = useState('')
  const [openModal, setOpenModal] = useState(false);
  

  const [showSellBook, setShowSellBook] = useState(true);
  const [showBookStatus, setShowBookStatus] = useState(false);
  const [showPurchase, setShowPurchase] = useState(false);

  const [previewList, setPreviewList] = useState([]);

  const [proPicPreview, setProPicPreview] = useState(
    "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png?20150327203541",
  );

  const [preview, setPreview] = useState(
    "https://images.icon-icons.com/3361/PNG/512/multimedia_communication_image_placeholder_photography_landscape_image_comics_picture_photo_gallery_image_icon_210828.png",
  );

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imgURL: "",
    price: 0,
    discountPrice: "",
    abstract: "",
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
    uploadedImages: [],
  });

  const[userDetails, setUserDetails] = useState({})

      const[userBook, setUserBook] = useState([])
      const[buyerBook, setBuyerBook] = useState([])
 

  useEffect(()=>{
    getUserData(),
    getUserBook(),
    getBuyerBook()
  },[])
 


  const onEditClick=async()=>{
    try {
      if(currentPswd==currentPswdInput){
        let reqBody= new FormData()

        for(const key in userDetails){
          reqBody.append(key, userDetails[key])
        }

        let apiResponse = await updateUser(userDetails._id, reqBody)

        if(apiResponse.status==200){
           
        
          toast.success('Updated')
        }else{
          toast.error(apiResponse.response.data.message)
        }
      }else{
        toast.error('password mismatch')
      }
    } catch (error) {
      console.log(error)
      
      
    }
  }

  const getUserData=async()=>{
    try {
      let apiResponse = await getUserDetails()
      if(apiResponse.status==200){
        setUserDetails(apiResponse.data)
        setCurrentPswd(apiResponse.data.password)
      }else{
        toast.error(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      
    }
  }

  const onProPicChange = (e) => {
    let urlPath = URL.createObjectURL(e.target.files[0]);

    setProPicPreview(urlPath);
    setUserDetails({...userDetails, proPic:e.target.files[0]})
  
  };

  const onImageChange = (e) => {
    console.log(e.target.files[0]);

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    let urlPath = URL.createObjectURL(e.target.files[0]);
    console.log(urlPath);
    setPreview(urlPath);
    setPreviewList([...previewList, urlPath]);
  };

  const onSubmitClick = async () => {
    try {
      let reqBody = new FormData();

      for (let key in bookData) {
        if (key != "uploadedImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.uploadedImages.forEach((eachImage) => {
            reqBody.append("uploadedImages", eachImage);
          });
        }
      }
      let apiResponse = await addBook(reqBody);
      if (apiResponse.status == 201) {
        alert("Succesfully added");
      } else {
        alert(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUserBook = async()=>{
        try {
            let apiResponse = await getUserBooks()
                    if(apiResponse.status==200){
                      setUserBook(apiResponse.data)
                    }else{
                       toast.error(apiResponse.response.data.message);
                    }
        } catch (error) {
            
        }
    }

    const getBuyerBook = async()=>{
        try {
            let apiResponse = await getBuyerBooks()
                    if(apiResponse.status==200){
                      setBuyerBook(apiResponse.data)
                    }else{
                       toast.error(apiResponse.response.data.message);
                    }
        } catch (error) {
            
        }
    }

  return (
    <>
      <Header />

      <div className="bg-gray-900 relative h-50">
        <div
          className="absolute -bottom-25 ms-20
                  w-55 h-55
                  rounded-full bg-white p-3
                  flex items-center justify-center"
        >
          <img
            className="w-full h-full rounded-full object-cover"
            src={`${BaseUrl}/Uploads/${userDetails.proPic}`}
            alt="profile pic"
          />
        </div>
      </div>

      <div className="mt-30 ms-10 mx-auto md:ms-20 me-10 md:me-20">
        <div className="flex justify-between">
          <div className="flex items-center mb-5 gap-2">
            <h1 className="font-semibold text-3xl">{userDetails.userName}</h1>
            <div
              className="bg-blue-500 rounded-full
                w-6 h-6
                flex items-center justify-center
                border-2 border-white mt-2"
            >
              <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
            </div>
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2
             px-3 h-10
             rounded-lg
             border border-blue-500
             text-blue-500
             hover:bg-blue-500 hover:text-white
             transition"
          >
            <FontAwesomeIcon icon={faPenToSquare} />
            Edit
          </button>
        </div>
        <p className="leading-relaxed text-justify">
         {userDetails.bio}
        </p>

        <div className="flex justify-center gap-2 mt-5">
          <button
            onClick={() => {
              setShowSellBook(true);
              setShowBookStatus(false);
              setShowPurchase(false);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Sell Book
          </button>
          <button
            onClick={() => {
              setShowSellBook(false);
              setShowBookStatus(true);
              setShowPurchase(false);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Book Status
          </button>
          <button
            onClick={() => {
              setShowSellBook(false);
              setShowBookStatus(false);
              setShowPurchase(true);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Purchase History
          </button>
        </div>

        {showSellBook && (
          <div className="bg-gray-500 p-3 mt-5 rounded-md">
            <h1 className="text-center text-2xl">Book details</h1>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="grid ">
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, title: e.target.value })
                  }
                  value={bookData.title}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Title"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, author: e.target.value })
                  }
                  value={bookData.author}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Author"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, noOfPages: e.target.value })
                  }
                  value={bookData.noOfPages}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="No. of Pages"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, imgURL: e.target.value })
                  }
                  value={bookData.imgURL}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="image URL"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, price: e.target.value })
                  }
                  value={bookData.price}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Price"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, discountPrice: e.target.value })
                  }
                  value={bookData.discountPrice}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Discount Price"
                />
                <textarea
                  onChange={(e) =>
                    setBookData({ ...bookData, abstract: e.target.value })
                  }
                  value={bookData.abstract}
                  placeholder="Abstract"
                  rows="4"
                  className=" px-3 py-1 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 mt-2"
                />
              </div>
              <div className="grid grid-cols-1">
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, publisher: e.target.value })
                  }
                  value={bookData.publisher}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Publisher"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, language: e.target.value })
                  }
                  value={bookData.language}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Language"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, ISBN: e.target.value })
                  }
                  value={bookData.ISBN}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="ISBN"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, category: e.target.value })
                  }
                  value={bookData.category}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Category"
                />
                <label htmlFor="imgU">
                  <input
                    onChange={(e) => onImageChange(e)}
                    hidden
                    type="file"
                    name=""
                    id="imgU"
                  />
                  <img className="w-50 mt-2" src={preview} alt="" />
                </label>
                {previewList.length > 0 && (
                  <div>
                    <div className="flex">
                      {previewList.map((eachImg) => (
                        <img className="w-50 mt-2" src={eachImg} alt="" />
                      ))}
                    </div>
                    {previewList.length < 3 && (
                      <label htmlFor="abc">
                        <input
                          onChange={(e) => {
                            onImageChange(e);
                          }}
                          hidden
                          type="file"
                          name=""
                          id="abc"
                        />
                        <img
                          className="w-10"
                          src="https://cdn-icons-png.flaticon.com/256/4604/4604818.png"
                        />
                      </label>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-center mt-3 gap-3">
              <button className="bg-orange-600 px-3 py-2 rounded-md">
                Reset
              </button>
              <button
                onClick={onSubmitClick}
                className="bg-green-600 px-3 py-2 rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        )}
        {showBookStatus && <div>
          
           {
  userBook?.length>0 && <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
 {
  userBook?.map((eachBook)=>(
    <>
     {/* card1 */}
   <div className="mx-auto max-w-55 overflow-hidden rounded-lg bg-white shadow mt-5">
  <img
    src={eachBook.imgURL}
    className="w-full h-auto object-contain"
    alt=""
  />
  <div className="p-3 text-center">
    <h3 className="text-lg font-medium text-blue-500">{eachBook.title}</h3>
    <p className="mb-1 text-sm text-primary-500">{eachBook.author} </p> 
    <p className="mt-1 text-gray-500">{eachBook.discountPrice}</p>
    
  </div>
  
</div>
    </>
  ))
 }


 </div>
 }</div>}
        {showPurchase && <div> {
  buyerBook?.length>0 && <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
 {
  buyerBook?.map((eachBook)=>(
    <>
     {/* card1 */}
   <div className="mx-auto max-w-55 overflow-hidden rounded-lg bg-white shadow mt-5">
  <img
    src={eachBook.imgURL}
    className="w-full h-auto object-contain"
    alt=""
  />
  <div className="p-3 text-center">
    <h3 className="text-lg font-medium text-blue-500">{eachBook.title}</h3>
    <p className="mb-1 text-sm text-primary-500">{eachBook.author} </p> 
    <p className="mt-1 text-gray-500">{eachBook.discountPrice}</p>
    
  </div>
  
</div>
    </>
  ))
 }


 </div>
 }</div>}
      </div>

      <Footer />
      <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
        <ModalHeader />
        <ModalBody>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
              Edit Profile
            </h3>

            <div className="flex justify-center mb-3">
              <label htmlFor="pro">
                <img className="w-50 rounded-full" src={proPicPreview} />
                <input onChange={(e)=>onProPicChange(e)} hidden type="file" name="" id="pro" />
              </label>
            </div>
            <div>
              <div className="block">
                <Label htmlFor="email">Your Username</Label>
              </div>
              <TextInput value={userDetails?.userName} onChange={(e)=>setUserDetails({...userDetails, userName:e.target.value})} 
                id="username"
                placeholder="Username"
                required
              />
            </div>
            <div>
              <div className="block">
                <Label htmlFor="password">Current Password</Label>
              </div>
              <TextInput onChange={(e)=>setCurrentPswdInput(e.target.value)} id="password" type="password" required />
            </div>
            <div>
              <div className="block">
                <Label htmlFor="confirmpassword">New Password</Label>
              </div>
              <TextInput onChange={(e)=>setUserDetails({...userDetails, password:e.target.value})} className="mb-2" id="confirmpassword" type="password" required />

              <div>
                <div className="block">
                  <Label htmlFor="bio">Bio</Label>
                </div>
                <Textarea onChange={(e) =>
    setUserDetails({ ...userDetails, bio: e.target.value })} value={userDetails.bio} id="bio"
                  placeholder="Tell something about yourself..."
                  rows={4}
                />
              </div>
            </div>

            <Button onClick={() => setOpenModal(false)}>Close</Button>
            <Button onClick={onEditClick}>Edit</Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default Profile;
