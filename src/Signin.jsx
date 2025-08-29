

    import { useState } from "react";
import {useNavigate } from "react-router";

export default function Signin() {
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword]=useState(false);
     const [errors, setErrors] = useState({ email: "", password: "" });

  const navigate = useNavigate();


  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    let validationErrors ={email:"",password:""} ;
    let isValid = true;

    if (!email.trim()) {
      validationErrors.email = "Email is required";
      isValid = false;
    }

    if (!password.trim())   {
      validationErrors.password = "Password is required";
      isValid = false;
    }

    setErrors(validationErrors);

    if (isValid) {
      console.log("Form submitted with:", { email, password });
      navigate("/Ranking");
    }
  };


  



  
  

  return (
    <>
       <div className="h-screen">
        <div className="lg:w-full md:w-[1200px] sm:w-[900px] w-[640px]  sm:pt-14 md:pt-14 pt-12  h-full lg:p-16  bg-black">
          <div className="w-[430px] h-[590px]   border border-gray-500 rounded-3xl lg:ml-[450px] md:ml-[300px] sm:ml-[200px] ml-[120px]">
            <div className="flex mt-9 text-center  flex-col ">
                <div className="w-20 h-20 rounded-2xl justify-center ml-44 bg-yellow-600">
                  <svg className="w-10 h-10 mt-4 ml-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6L9 9l3-7 3 7-3-3zm3 3l4.5 7.5L21 10l-6-1z"></path></svg>
                </div>
                   <h1 className="text-3xl text-yellow-600 font-extrabold mt-2">Welcome Back</h1>
                   <p className="text-gray-400 mt-2 text-[15px] ">Sign in to access your account</p>
            </div>

              

              <form className="flex flex-col" onSubmit={handleSubmit}>
                <label className="text-[15px] mt-6 ml-7 text-gray-400">Username or Email </label>
                <div className="relative w-[360px] h-14 ml-9 mt-2">
                  <div className="absolute left-3  top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div>
                  <input className="w-full bg-[#17171a] mt-1  border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Enter username or email" type="text"  value={email}
          onChange={(e) => setEmail(e.target.value)}/>
                  {errors.email && (
          <p className="text-red-500 text-sm ml-1 mt-1">{errors.email}</p>
        )}
</div>
                
                      
                    <label className="  text-[15px] mt-6 ml-7 text-gray-400">Password</label>
                <div className="relative flex flex-row w-[360px] h-14 ml-9 mt-2">
                  <div className="absolute  left-3  top-1/2 transform -translate-y-1/2 text-gray-400">
                  <img className="w-5 h-5 mt-1"  src="lock_24dp_999999_FILL0_wght400_GRAD0_opsz24 (1).png"/>

                  </div>
                  <input className="w-full bg-[#17171a] mt-1  border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Enter Password" 
                   type={showPassword ? "text" : "password"}
                      value={password}
          onChange={(e) => setPassword(e.target.value)}/>

                    <div className="absolute right-3"  onClick={togglePasswordVisibility}>
                   <img className="w-5 h-5 mt-5 " 
                    src={showPassword
                ? "visibility_24dp_999999_FILL0_wght400_GRAD0_opsz24 (1).png"
                : "visibility_off_24dp_999999_FILL0_wght400_GRAD0_opsz24.png"
            }
            alt="Toggle visibility"
          />

         

                  </div>
                  </div>
                   {errors.password && (
        <p className="text-red-500 text-sm ml-10 mt-1">{errors.password}</p>
      )}


                   <div className="flex p-5 items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                    <input className="w-4 h-4 bg-gray-800 border-gray-700 rounded focus:ring-yellow-500" type="checkbox"/>
                    <span className="text-sm text-gray-400">Remember me</span></label>
                    <button type="button" className="text-sm text-yellow-400 hover:text-yellow-300 transition-colors">Forgot password?</button></div>
                     
                    <button type="submit" className="w-[360px] ml-9 bg-yellow-500  text-black font-bold py-3 rounded-xl hover:bg-yellow-400  flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>Sign In</button>
              
                      <p className="text-[15px] text-gray-400 p-2 text-center">Don't have an account? <span className="text-[15px] text-yellow-500 font-bold">Sign up</span></p>

              </form>


          </div>

        </div>

       </div>
          </>
       )
}