import React from 'react'

const AdminHeader = () => {
  return (
    <>
    <div className="flex items-center justify-between p-3 md:grid md:grid-cols-3 text-right">
        <div className="flex items-center">
    <img
      className="w-12"
      src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png"
    />
    <h1 className="text-2xl md:hidden ms-2 font-bold">Welcome Admin</h1>
  </div>
  <div className="hidden md:flex justify-center items-center">
    <h1 className="font-bold text-2xl">Welcome Admin</h1>
  </div>
  <div>
    <button className='bg-black rounded-md px-3 py-2 text-white'>Logout</button>
  </div>
    </div>
    </>
  )
}

export default AdminHeader