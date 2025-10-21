import React, { useEffect, useState } from 'react'
import {UserData} from "./API"


const User = () => {

    const [user, setUser] = useState(null)


    useEffect(() => {


        UserData().then(data=>setUser(data)).catch((err)=>{
            console.log("Error",err);
            
        })
     
    }, [])
    

    console.log(user);
    



  return (
    <div>
        {user?.map((item,index)=>{

            return(
                <div key={item.id}>
                    <h1 className='text-3xl font-semibold text-blue-600'>{item.name}</h1>
                </div>
            )

        })}
    </div>
  )
}

export default User