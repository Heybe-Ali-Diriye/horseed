import React from 'react'

function DoctorCar(props) {
  return (

            <div>

                <div className='flex items-end bg-slate-300 w-[300px] h-[380px] rounded-lg'>
                    <img className='w-[400px] h-[350px]' src="/imageDoctor-removebg-preview.png" alt="" />
                </div>

                <div className='mt-5'>
                    <h3 className='font-semibold '>{props.title}</h3>
                    <p>{props.id}</p>
                </div>
            </div>
  )
}

export default DoctorCar