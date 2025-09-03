import React from 'react';
import {Link} from 'react-router-dom';

// import photo 
import LoginPhoto from "../assets/images/login.jpg";

// import react icon
import { IoFastFoodOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";


function IconInput({label,children,placeholder,type}){
    return(
        
        <div className="w-full mt-4">
            {label && <label className="block text-lg font-medium text-gray-700 mb-1">{label}</label>}

            <div className="flex justify-left items-center w-full relative h-12 border mt-4">
                <div className="icon__wrapper w-14 absolute flex justify-center items-center">
                    <span className="text-xl opacity-80 text-gray-500">{children}</span>
                </div>

                <input type={type} placeholder={placeholder} className="w-full h-full pl-14 rounded-md"/>
            </div>
        </div>

    )

}

function Login(){
    return(
        <section className="flex justify-center items-center w-full h-screen bg-white">

              <div className="form-container overflow-hidden rounded-2xl flex flex-col md:flex-row justify-between drop-shadow-xl border w-full md:w-11/12 max-w-screen-xl">

                  {/*form section  */}
                  <div className="form-section w-full md:w-1/2 px-10 md:px-24 py-12">
                    <div className="logo-wrap flex justify-left gap-x-1 items-center">
                        <IoFastFoodOutline className="text-xl"/>

                        <span>Dozzy</span>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-semibold text-black mt-6 opacity-80">Welcome Back!</h1>
                    <p className="text-black opacity-60 mt-3 mb-6 md:mb-10">Sign in with your email address and password</p>


                    

                    <IconInput label="Email" placeholder="Email" type="text">
                        <MdOutlineMailOutline />
                    </IconInput>

                    <IconInput label="Password" placeholder="Password" type="password">
                        <RiLockPasswordLine />
                    </IconInput>


                    <div className="flex justify-between items-center mt-3">
                        <div className="item">
                            <input type="checkbox"/>
                            <span className="text-neutral-500 ml-1">Remember Me</span>
                        </div>

                        <div className="item">
                            <a href="" className="text-blue-400">Forgot Password?</a>
                        </div>
                    </div>

                    

                    <button className="bg-bcolor text-white text-lg md:text-xl w-full py-3 rounded-xl mt-5">Login</button>


                    <p className="text-center mt-6 md:mt-8 text-neutral-500 text-sm md:text-base">Don't have an account?
                         <Link to="/signup" className="text-blue-400 ml-1">Sign Up</Link>
                    </p>

                  </div>

                  {/*illustration section  */}
                  <div className="illustration-section hidden sm:block w-1/2 bg-bcolor">
                    <img src={LoginPhoto} className="object-cover object-center w-full h-full" alt="loginphoto"/>
                  </div>

              </div>


        </section>
    )

}

export default Login;