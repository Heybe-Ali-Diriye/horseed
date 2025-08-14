import React from 'react'
import DoctorCar from '../components/DoctorCar'

function Doctor(props) {
    return (
        <section>
            <div className='text-center'>
                <h1 className='text-7xl font-semibold'>Meet Our Professionals</h1>
                <p className='mt-5  '>Our team of dental experts is devoted to delivering outstanding <br /> care and ensuring every patient has a positive experience.</p>
            </div>

            <div className='flex items-center justify-center gap-20 mt-24 '>

                <DoctorCar title="Heybe Ali" id="Senior Dentist" />
                <DoctorCar title="Heybe " id="Senior Dentist" />
                <DoctorCar title="Heybe aaa" id="Senior Dentist" />
            </div>

            <div className='flex items-center justify-center gap-20 mt-24 '>
                <DoctorCar title="Heybe Ali" id="Senior Dentist" />
                <DoctorCar title="Heybe " id="Senior Dentist" />
                <DoctorCar title="Heybe aaa" id="Senior Dentist" />

            </div>

        </section>

    )
}

export default Doctor