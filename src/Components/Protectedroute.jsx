import React from 'react'
import { Outlet,Navigate } from 'react-router-dom';

const Protectedroute = () => {

const user = localStorage.getItem("User");
console.log(12,user);

  return (
    <div>
    {

        user?<Outlet></Outlet>:<Navigate to={"/"}/>
    }

    </div>
  )
}

export default Protectedroute