import { React,useState} from "react"
import { useNavigate } from "react-router-dom";

const Signup = ()=>{

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    agencyStatus: "", // "yes" or "no"
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    // For radio buttons
    const v = type === "radio" ? e.target.id === name ? value : value : value;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required";
    } else if (!/^\+?[0-9]{7,15}$/.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = "Invalid phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // companyName optional, no validation

    if (!formData.agencyStatus) {
      newErrors.agencyStatus = "Please select agency status";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;
      
      console.log("Login submitted", formData);
        navigate("/Dashboard");
    
  };

    return(
        <>
        
           <div className="d-flex justify-content-center align-items-center vh-100 "  style={{ fontFamily: '"adobe-clean", sans-serif' }}>
             <div className=" rounded border bg-light " style={{ height: "812px", width: "375px" }}> 
                 <h2 className="fw-semibold fs-2 w-75 p-3 mt-4 ">Create your PopX account</h2>
                 
                 <form onSubmit={handleSubmit} noValidate>
                
                <div className="m-3 position-relative" >
                 {/* Name*/}
                <label htmlFor="fullName" className="form-label">
                   <span className="badge position-absolute bg-light ms-2 mt-1 p-1 fw-medium" style={{color:'#6C25FF'}}>Full Name<span className="text-danger">*</span></span> </label>
                <input type="text" className={`form-control bg-light ${errors.fullName ? "is-invalid" : ""}`}
                 id="fullName" name="fullName" placeholder="Enter Name"  value={formData.fullName}
              onChange={handleChange}/>
              {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                 {/* Phone Number*/}
                <label htmlFor="phoneNumber" className="form-label ">
                   <span className="badge position-absolute bg-light ms-2 mt-1 p-1 pe-3 fw-medium" style={{color:'#6C25FF'}}>Phone Number<span className="text-danger">*</span></span> </label>
                <input type="tel" className={`form-control bg-light ${errors.phoneNumber ? "is-invalid" : ""}`} id="phoneNumber" name="phoneNumber" placeholder="Enter Phone Number" value={formData.phoneNumber}
              onChange={handleChange}/>
              {errors.phoneNumber && <div className="invalid-feedback">{errors.phoneNumber}</div>}
                {/*Email Address*/}
                <label htmlFor="email" className="form-label ">
                   <span className="badge position-absolute bg-light ms-2 mt-1 p-1 pe-3 fw-medium" style={{color:'#6C25FF'}}>Email Address<span className="text-danger">*</span></span> </label>
                <input type="email" className={`form-control bg-light ${errors.email ? "is-invalid" : ""}`} name="email" id="email" placeholder="Enter Email Address"  value={formData.email}
              onChange={handleChange}/>
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                {/* Password*/}
                <label htmlFor="password" className="form-label ">
                   <span className="badge position-absolute bg-light ms-2 mt-1 p-1 pe-3 fw-medium" style={{color:'#6C25FF'}}>Password<span className="text-danger">*</span></span> </label>
                <input type="password" className={`form-control bg-light ${errors.password ? "is-invalid" : ""}`} id="password" name="password" placeholder="Enter Password" value={formData.password}
              onChange={handleChange}/>
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                {/*Company Name*/}
                <label htmlFor="companyName" className="form-label ">
                   <span className="badge position-absolute bg-light ms-2 mt-1 p-1 pe-3 fw-medium" style={{color:'#6C25FF'}}>Company Name</span> </label>
                <input type="text" className="form-control bg-light" id="companyName" name="companyName" placeholder="Enter Company Name" value={formData.companyName}
              onChange={handleChange}/>
                
                {/*Radio Button*/}
                <div className="m-3">
                   <p>Are you an Agency?<span className="text-danger">*</span></p>                   
                    <div className="form-check form-check-inline">
                        <input className={`form-check-input bg-light ${errors.agencyStatus ? "is-invalid" : ""}`} type="radio" name="agencyStatus" id="agencyYes" value="yes"  checked={formData.agencyStatus === "yes"}
                onChange={handleChange} />
                        <label htmlFor="agencyYes" className="form-check-label ">Yes </label>
                    </div>
                    <div className="form-check form-check-inline" >
                        <input className={`form-check-input bg-light ${errors.agencyStatus ? "is-invalid" : ""}`}  type="radio" name="agencyStatus"  id="agencyNo" value="no" checked={formData.agencyStatus === "no"}
                onChange={handleChange} />
                        <label className="form-check-label" htmlFor="agencyNo" >No</label>
                    </div>
                    
                </div>
                
                <div className="d-grid mt-5">
                    <button type="submit" className="btn btn-primary btn-lg "  style={{backgroundColor:'#6C25FF'}}>Create Account</button>
                </div>
                
            </div>
            </form>
             </div>
            </div>
        </>
    )
};

export default Signup;

