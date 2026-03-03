import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { getAllBooks } from '../Services/AllApi'
import { toast } from 'react-toastify'

const Book = () => {

  const [token,setToken]= useState(null)
  const [data, setData] = useState([])

  const[searchkey, setSearchkey]= useState('')

  const [allCategory, setAllCategory] = useState([])

  const [copyData, setCopyData] = useState([])


  useEffect(()=>{
    let tkn = localStorage.getItem('token')
    if(tkn){
      setToken(tkn)
      getData()
    }
  },[searchkey])

  const getData=async()=>{
    try {
      let apiResponse = await getAllBooks(searchkey)
      if(apiResponse.status==200){
        setData(apiResponse.data)
        setCopyData(apiResponse.data)

        let categoryArray = apiResponse.data.map((eachBook)=>eachBook.category)
        console.log(categoryArray)

        let dummyCat=[]

        categoryArray.forEach((eachCategory)=>{
          if(!dummyCat.includes(eachCategory)){
            dummyCat.push(eachCategory)
          }
        })

        setAllCategory(dummyCat)
        

        
      }else{
        toast.error(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong while getting data')
      
    }
  }
  console.log("all cat",allCategory)

  const filterAccCat=(cat)=>{
    setData(copyData.filter((eachBook)=>eachBook.category==cat))
  }

  return (
    <>
    <Header/>
   
      {
        token?<><h1 className='text-center mb-5 mt-5 text-3xl font-semibold'>Collections</h1>

      <div className="flex justify-center">
  <div className="flex w-full max-w-md">
    <input onChange={(e)=>setSearchkey(e.target.value)} type="text"
      placeholder="Search by title"
      className="flex-1 border border-gray-300 px-3 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <button className="bg-blue-700 text-white px-4 py-2 rounded-r-md hover:bg-blue-800">
      Search
    </button>
  </div>
</div>

<div className='md:grid grid-cols-[1fr_4fr] md:py-10 md:px-20 p-5'>
  <div>
    <h1>Filters</h1>
    {
      allCategory?.length>0 && <div>
        <div class="mt-3">
    <input onClick={getData} name='cat' id="all" type="radio"/>
    <label htmlFor="all" class="ms-3">All Books</label>
  </div>
        {
          allCategory?.map((eachCat,index)=>(
            <div class="md:block justify-center">
  <div class="mt-3">
    <input onClick={()=>filterAccCat(eachCat)} name='cat' id={index} type="radio"/>
    <label htmlFor={index} class="ms-3">{eachCat}</label>
  </div>
</div>
          ))
        }
      </div>
    }

  </div>

 {
  data?.length>0 && <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
 {
  data?.map((eachBook)=>(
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
    <div className='mt-2'>
      <Link className='bg-green-500 rounded-md px-3 py-2' to={`${eachBook._id}/viewbook`}>View Book</Link>
    </div>
  </div>
  
</div>
    </>
  ))
 }


 </div>
 }

</div></>:<div>
  <h1 className='text-center text-red-600 text-3xl'>All books can only be accessed by logged-in users!</h1>
  <div className='text-center'>
    <Link className='text-blue-600 underline' to={'/login'}>Click here to login</Link>
  </div>
  <div className='flex justify-center'>
    <img src='https://cdn-icons-gif.flaticon.com/17905/17905775.gif'/>
  </div>
</div>
      }

    <Footer/>
    </>
  )
}

export default Book