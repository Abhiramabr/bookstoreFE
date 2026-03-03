import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import './Home.css'
import Footer from '../components/Footer'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getLimitedBooks } from '../Services/AllApi'
import { toast } from 'react-toastify'

const Home = () => {

  const[data,setData]=useState([])

  useEffect(()=>{
    getData()
  }, [])

  const getData = async()=>{
    try {
      let apiResponse= await getLimitedBooks()
    if(apiResponse.status==200){
      setData(apiResponse.data)
    }else{
      toast.error(apiResponse.response.data.message)
    }
    } catch (error) {
      console.log(error)
      
    }
  }
  return (
    <>
    <Header/>

    <div className='bg text-white flex flex-col justify-center items-center'>

      <h1 className='text-4xl'>Wonderful Gifts</h1>
      <p className='mt-3 text-2xl mb-6'>Give your family and friends a book</p>
      <div className='flex focus-within:border-blue-600
      focus-within:ring-2 focus-within:ring-blue-500 rounded-full'>
        <input type='text' placeholder='Search Books' className='outline-none rounded-s-full bg-white text-gray-600 px-3 py-1 w-80 h-9'/>
        <div className='bg-white text-blue-600 rounded-e-full px-3 py-1'>
          <button className='cursor-pointer'><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
        </div>
      </div>


    </div>

    <div className='text-center mt-10'>
      <h3 className='text-2xl'>NEW ARRIVALS</h3>
      <h2 className='text-3xl'>Explore Our Latest Collection</h2>

      {
    data?.length>0 &&  <div className='flex flex-col md:flex-row flex-wrap gap-3'>
      {
        data?.map((eachBook)=>(
          
        
<div className="mx-auto max-w-55 overflow-hidden rounded-lg bg-white shadow mt-5">

  <img
    src={eachBook.imgURL}
    className="w-full h-auto object-contain"
    alt=""
  />
  <div className="p-3">
    <h3 className="text-lg font-medium text-blue-500">{eachBook.title}</h3>
    <p className="mb-1 text-sm text-primary-500">{eachBook.author}</p> 
    <p className="mt-1 text-gray-500">{eachBook.discountPrice}</p>
    
  </div>
</div>
        ))
      }
        

      </div>
  }

      <div className='mt-3'>
        <button className='bg-blue-800 text-white px-3 py-2 cursor-pointer'>Explore More</button>
      </div>
    </div>

    <section className="mt-10 md:flex gap-10 px-10 justify-center">

  {/* LEFT CONTENT */}
  <div className="md:w-1/2">
    <div className="text-center mb-5">
      <h3 className="text-sm tracking-widest text-gray-500">
        FEATURED AUTHORS
      </h3>
      <h2 className="text-2xl font-bold">
        Captivates with every word
      </h2>
    </div>

    <p className="text-left md:text-justify text-gray-600 leading-relaxed">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga
      nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam
      odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias.
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt earum
      possimus accusantium necessitatibus id neque soluta quibusdam explicabo
      laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur
      sequi error.

      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.
    </p>
  </div>

  {/* RIGHT IMAGE */}
  <div className="md:w-1/2 flex justify-center mt-5">
    <img
      className="w-full max-w-sm rounded-lg object-cover"
      src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
      alt="Author"
    />
  </div>

</section>

<section className='mt-20 px-10'>
  <div className='text-center'>
    <h3 className="text-sm tracking-widest text-gray-500">
        TESTIMONIALS
      </h3>
      <h2 className="text-2xl font-bold">
        See What Others Are Saying
      </h2>
  </div>
  <div className='flex justify-center mt-5'>
    <img className='rounded-full w-52 h-52 object-cover' src='https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' alt='img'/>
  </div>
  <h4 className='text-center text-xl mt-3'>Tressa Joseph</h4>
  <p className="text-justify md:text-justify text-gray-600 leading-relaxed mt-7">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore perspiciatis porro eveniet. Optio necessitatibus provident autem, quam qui, dicta molestiae quis quia deleniti aliquam magnam temporibus mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, deserunt optio eum dolorum iure consectetur quia facilis porro modi placeat ea quis explicabo maxime voluptatum unde animi nemo aperiam quos!</p>
</section>
<Footer/>
    </>
  )
}

export default Home