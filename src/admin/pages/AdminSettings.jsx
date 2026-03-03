import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import Footer from "../../components/Footer";
import { toast } from "react-toastify";
import { getUserDetails, updateUser } from "../../Services/AllApi";
import { BaseUrl } from "../../Services/BaseURL";

const AdminSettings = () => {
  const [preview, setPreview] = useState(
    "https://www.shutterstock.com/image-vector/vector-flat-illustration-grayscale-avatar-600nw-2264922221.jpg",
  );

  const [userDetails, setUserDetails] = useState({
    userName: "",
    password: "",
    proPic: "",
  });

  const [existingPswd, setExistingPswd] = useState("");
  const [newPswd, setNewPswd] = useState("");

  useEffect(() => {
    getData();
  }, []);

  const onSubmitClick = async () => {
    try {
      if (existingPswd == userDetails.password) {
        console.log(newPswd);

        let reqBody = new FormData();

        delete userDetails.password

        for (const key in userDetails) {
          reqBody.append(key, userDetails[key]);
              
        }
          reqBody.append('password',newPswd)
        console.log(userDetails);
        let apiResponse = await updateUser(userDetails._id, reqBody);

        if (apiResponse.status == 200) {
             getData();
          toast.success("Updated");
         
        } else {
          toast.error(apiResponse.response.data.message);
        }
      } else {
        toast.error("Password mismatch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getData = async () => {
    try {
      let apiResponse = await getUserDetails();
      console.log(apiResponse);
      if (apiResponse.status == 200) {
        setUserDetails(apiResponse.data);

        let prevData=apiResponse.data.proPic
        if(prevData.length>0){
            setPreview(`${BaseUrl}/uploads/${prevData}`)
        }
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const onImageChange = (e) => {
    let file = e.target.files[0];

    setPreview(URL.createObjectURL(file));

    setUserDetails({ ...userDetails, proPic: file });
  };

  return (
    <div>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_3fr]">
        <AdminSideBar />

        <div className="flex justify-center">
          <div className="  bg-gray-800 w-130 h-115 rounded-2xl my-5 ">
            <div className="flex justify-center my-8">
              <label htmlFor="proPic">
                <img className="w-40 rounded-full" src={preview} alt="" />
                <input
                  onChange={(e) => onImageChange(e)}
                  type="file"
                  id="proPic"
                  hidden
                />
              </label>
            </div>
            <div className="flex justify-center flex-col items-center my-5">
              <input
                onChange={(e) =>
                  setUserDetails({ ...userDetails, userName: e.target.value })
                }
                value={userDetails?.userName}
                className="bg-white w-90 py-3 ps-3 rounded-xl"
                placeholder="User Name"
                type="text"
              />
              <input
                onChange={(e) => setExistingPswd(e.target.value)}
                className="bg-white w-90 py-3 ps-3 rounded-xl mt-5"
                placeholder="Existing Password"
                type="password"
              />
              <input
                onChange={(e) => setNewPswd(e.target.value)}
                className="bg-white w-90 py-3 ps-3 rounded-xl mt-5"
                placeholder="New Password"
                type="password"
              />
            </div>
            <div className="flex justify-center">
              <button
                onClick={onSubmitClick}
                className="text-white p-2 bg-orange-600 rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminSettings;
