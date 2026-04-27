import React from 'react'

type PropsTitle = {
  color: string;
}

const Title = ({ color }: PropsTitle) => {
  return (
    <div className={`flex justify-between w-120 items-center bg-${color}-700 p-4 rounded-lg text-white`}>
        <h1 className="text-3xl font-bold ">1 Agenda/Topic</h1>
        <h2 className="text-xl font-semibold">SAAS-000 ♦</h2>
    </div>
  )
}

export default Title