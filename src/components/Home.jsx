import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Welcome = () => {

const navigate =  useNavigate();

//handle Sign up
const handleSignUp=()=>{
  console.log("Sign Up");
  navigate("/Signup");  
}


//handle Sign In 
const handleSignIn=()=>{
  console.log("Sign In");
  navigate("/Signin");
}

  return (
    <>
      <div className=" d-flex justify-content-center align-items-center vh-100 "  style={{ fontFamily: '"adobe-clean", sans-serif' }}>
        <div
          className="d-flex flex-column justify-content-end align-items-start p-4 rounded text-center border bg-light "
          style={{ height: "812px", width: "375px" }}
        >
          <div class=" w-auto p-1 text-start">
          <h3 className="fs-3 fw-bold">Welcome to PopX</h3>
          <p className="text-muted m-1 fs-5 ">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
          </p>
          </div>
          <div className="d-grid gap-2 col-12 mx-auto m-4">
            <button className="btn text-light btn-lg fw-bolder" style={{backgroundColor:'#6C25FF'}} type="button" onClick={handleSignUp}>Create Account</button>
            <button className="btn text-dark btn-lg fw-bolder"  style={{backgroundColor:'#6C25FF4B'}} type="button" onClick={handleSignIn}>Already Registered? Login</button>
          </div>
        </div>
      </div>
    </> 
  );
};

export default Welcome;
