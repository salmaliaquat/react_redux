import axios from "axios"


export const UserData =async ()=>{

    const response = await axios.get("https://jsonplaceholder.typicode.com/users")

    // console.log("API",response);

    return response.data
    

}