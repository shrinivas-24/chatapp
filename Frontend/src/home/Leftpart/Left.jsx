import React from 'react'
import Search from './Search'
import Users from './Users'
import Logout from './Logout'

const Left = () => {
  return (
    <div className='w-full  text-white bg-black'>
      <Search />
      <div className='overflow-y-auto no-scrollbar' style={{ minHeight: "calc(84vh - 10vh)" }}>
        <Users />
      </div>
      <Logout />
    </div>
  )
}

export default Left