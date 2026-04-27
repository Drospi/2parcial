import React from 'react'
import Image from 'next/image'
import rombo from '../../public/rombo.png'

type PropsTitle = {
  color: string;
}

const Title = ({ color }: PropsTitle) => {
  return (
    <div className={`flex justify-between w-120 items-center ${color} p-4 rounded-lg text-white`}>
        <h1 className="text-3xl font-bold ">1 Agenda/Topic</h1>
        <div className='flex items-center gap-2'>

        <h2 className="text-xl font-semibold gap-2">SAAS-000    </h2>
        <Image src={rombo} alt="Rombo" width={30} height={30} />
        </div>
    </div>
  )
}

export default Title