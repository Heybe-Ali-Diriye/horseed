import React from 'react'
import ButtonOne from '../components/Button-1'
import ButtonTwo from '../components/Button-two'

function HomePage() {
    return (
        <main>
            <section className='flex justify-between px-72 '>
                <div className=' '>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
                        <h1 className='text-4xl font-semibold mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Reprehenderit, velit</h1>
                    </div>

                    <div className='mt-10'>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, velit <br /> adipisicing elit. Reprehenderit, velit </p>

                        <div className='flex gap-10'>
                        <ButtonOne />
                        <ButtonTwo />
                        </div>
                    </div>
                </div>

                <div>
                    <img src="/imageDoctor-removebg-preview.png" alt="" />
                </div>
            </section>

        </main>
    )
}

export default HomePage