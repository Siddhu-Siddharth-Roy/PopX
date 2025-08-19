import React,{useState} from "react";
import { useNavigate } from "react-router-dom";



 const Signin =()=>{
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

   const [errors, setErrors] = useState({
    email: "",
    password: "",
  })

   const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

   const validate = () => {
    const newErrors = { email: "", password: "" };
    let valid = true;

    if (!formData.email) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

     const handleSubmit = (e) => {
            e.preventDefault();

            if (!validate()) return;

    
                 console.log("Login submitted", formData);

    // Navigate to dashboard on success
                navigate("/dashboard");
  };

    return(
        <>
          <div className="d-flex justify-content-center align-items-center vh-100 ">
            <div className=" rounded border bg-light " style={{ height: "812px", width: "375px" }}> 
                
            <h2 className="fw-semibold fs-2 w-75 p-3 mt-4 m-2">Signin to your PopX account</h2>
            <p className="text-muted fs-5  m-2  w-75 ps-3">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
            </p>
            <form onSubmit={handleSubmit} noValidate>
              {/* Email Input */}
            <div className="m-3 position-relative" >
                <label htmlFor="emailInput" className="form-label ">
                   <span className="badge position-absolute bg-light ms-1 mt-1 p-1 fw-lighter" style={{color:'#6C25FF'}}>Email Address</span> </label>
                <input type="email" className={`form-control bg-light ${
                  errors.email ? "is-invalid" : ""
                }`} id="emailInput" placeholder="Enter Email Address" name="email" value={formData.email} onChange={handleChange}/>
                {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}

            {/* Password Input */} 
            
                <label htmlFor="passwordInput" className="form-label ">
                   <span className="badge position-absolute bg-light ms-1 mt-1 p-1 pe-3 fw-lighter" style={{color:'#6C25FF'}}>Password</span> </label>
                <input type="password" className={`form-control bg-light  ${
                  errors.password ? "is-invalid" : ""
                }`} id="passwordInput" placeholder="Enter Password" name="password"
                value={formData.password}
                onChange={handleChange}/>
                {errors.password && (
                <div className="invalid-feedback">{errors.password}</div>
              )}
            </div> 
                <div className="d-grid gap-2 col-11 mx-auto ">
                    <button type="submit" className="btn btn-primary btn-lg "  style={{backgroundColor:'#6C25FF'}}>Login</button>
                </div>
                </form>
            </div>
        </div>
        </>
    );
};
export default Signin;