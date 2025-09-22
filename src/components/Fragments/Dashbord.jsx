import React from "react";
import Bu from "../Elements/Button/Btn";


const email = localStorage.getItem("email");




const Dashbord = () => {
    return (
        <div className="items-center justify-center w-[40%] m-30 mb-20">
            <p className="text-blue-600 font-bold text-sm">Wellcome {email} </p>
            <h1 className="font-bold text-blue-600 text-5xl my-5">E-Book</h1>
            <p className="text-sm ">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, dolores ipsam rem assumenda illum perferendis quia corrupti dignissimos perspiciatis expedita excepturi eligendi necessitatibus explicabo maxime unde ullam illo tenetur esse laboriosam? Hic officiis praesentium sapiente labore. Fugit ipsum, aperiam eaque perspiciatis adipisci explicabo? A magnam maiores sapiente, at est ipsum.
            </p>
            <Bu text="Lihat" variant="bg-blue-600 rounded my-5 text-white w-20 text-sm "></Bu>
        </div>
    )
}

export default Dashbord;