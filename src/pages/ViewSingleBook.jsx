import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { getSingleBook, getUserBooks, makePayment } from '../Services/AllApi'
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { BaseUrl } from '../Services/BaseURL';
import { toast } from 'react-toastify';
import {loadStripe} from '@stripe/stripe-js';

const ViewSingleBook = () => {

    //Returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes.
    const {id}= useParams()
    console.log(id)

    const[data,setData]= useState({})

    const [openModal, setOpenModal] = useState(false);



    useEffect(()=>{
        getData()
    },[])

    const getData=async()=>{
        try {
            let apiResponse = await getSingleBook(id)
            if(apiResponse.status==200){
                setData(apiResponse.data)
            }else{
                alert(apiResponse.response.data.message)
            }
        } catch (error) {
            console.log(error)
            
        }

    }




    const onBuyClick = async () => {
    try {
      const stripe = await loadStripe(
        "pk_test_51T5LKoBCSPl7jAtesLW3JPtdIOVRgUVeuXaOSfujqKAgnkHlLijn5q6yOEOnUgxlU8FUaRWR2EsrxoM1NRCsPfX400t6mxFpbx",
      );

      let apiResponse = await makePayment(data._id);

      if (apiResponse.status == 200) {
        let session = apiResponse.data;
        console.log(session);
        window.location.href = session.url;
      } else {
        toast.error("Payment failed");
        console.log(apiResponse);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something  went wrong while doing payment");
    }
  };

  return (
    <>
    <Header/>

    <div className='border border-black grid grid-cols-2 md:grid-cols-3 m-7 p-4'>
        <div className='w-1/2'>
            <img src={data?.imgURL}/>
        </div>
        <div>
            <h1 className='text-center text-3xl font-semibold'>Title</h1>
            <div className='flex flex-col gap-4'>
                <div className='flex justify-center gap-4'>
                <p><span className='font-semibold'>Author Name:</span> {data?.author}</p>
                <p><span className='font-semibold'>Publisher:</span> {data?.publisher}</p>
            </div>
            <div className='flex justify-center gap-4'>
                <p><span className='font-semibold'>price</span> {data?.price}</p>
                <p><span className='font-semibold'>Discount Price:</span> {data?.discountPrice}</p>
            </div>
            <div className='flex justify-center gap-4'>
                <p><span className='font-semibold'>Number of Pages:</span> {data?.noOfPages}</p>
                <p><span className='font-semibold'>ISBN:</span> {data?.ISBN}</p>
            </div>
            <div className='flex justify-center gap-4'>
                <p><span className='font-semibold'>Language:</span> {data?.language}</p>
                <p><span className='font-semibold'>Category:</span> {data?.category}</p>
            </div>
            </div>
        </div>

        <div className='flex flex-col gap-4'>
            <div>
                <button onClick={() => setOpenModal(true)} className='px-3 py-2 bg-green-500'>More Images</button>
            </div>
            <p><span className='font-semibold'>Abstract:</span> {data?.abstract}</p>
             <div className='flex gap-4'>
                <button className='px-3 py-2 bg-blue-500'>Go Back</button>
              <button onClick={onBuyClick} className='px-3 py-2 bg-green-500'>By Now</button>
             </div>
        </div>


    </div>
    <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Uploaded Images</ModalHeader>
        <ModalBody>
          <div className="space-y-6">

            <div className='flex justify-between'>

                {
                    data?.uploadedImages?.map((eachImage)=>(
                        <>
                        <img className='w-1/3 p-2' src={`${BaseUrl}/uploads/${eachImage}`}/>
                        </>
                    ))
                }

            </div>
            
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>Close</Button>
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}

export default ViewSingleBook