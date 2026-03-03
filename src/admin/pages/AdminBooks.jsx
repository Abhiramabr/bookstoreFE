import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { getAllBooks, getAllUsers } from '../../Services/AllApi'
import { toast } from 'react-toastify'

const AdminBooks = () => {

  const[showBooks, setShowBooks] = useState(true)
  const[showUsers, setShowUsers]= useState(false)

  const[bookData, setBookData] = useState([])

   const [userData,setUserData] = useState([])

  useEffect(()=>{
    getData(),
    getUser()
  },[])

  const getData = async()=>{
    try {
      let apiResponse = await getAllBooks("")
      if(apiResponse.status==200){
        setBookData(apiResponse.data)
      }else{
        toast.error(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
      
    }
  }

  const getUser=async()=>{
    try {
      let apiResponse = await getAllUsers("")
    if(apiResponse.status==200){
      setUserData(apiResponse.data)
    }else{
       toast.error(apiResponse.response.data.message);
    }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting data admin");
    }
  }

  return (
    <>
    <AdminHeader/>
    <div className='grid grid-cols-[1fr_3fr]'>
        <AdminSideBar/>
        <div>
          <div className='flex justify-center mt-10 gap-3'>
            <button onClick={()=>{setShowBooks(true)
              setShowUsers(false)
            }} className='bg-amber-500 p-2 rounded-md'>Books</button>
            <button onClick={()=>{setShowBooks(false)
              setShowUsers(true)
            }} className='bg-amber-500 p-2 rounded-md'>Users</button>

          </div>

          {
            showBooks && <div>{
  bookData?.length>0 && <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
 {
  bookData?.map((eachBook)=>(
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
 }</div>
          }

          {
        showUsers && <div>{userData.length > 0 ? (
        <div className="grid grid-cols-4 m-3">
          {userData.map((eachBook, index) => (
            <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20">
              <div>
                <img src={eachBook?.proPic} alt="" />
              </div>
              <div className="text-center">
                <h3>{eachBook?.userName}</h3>
                <h3>{eachBook?.email}</h3>
                <h3>{eachBook?.bio}</h3>
                <h3>{eachBook?.userType}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h1>No data added</h1>
      )}
      </div>
      }
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminBooks