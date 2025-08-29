
import { Link } from "react-router";

const Profile =() =>{
  return(
        <div>
            
      <div className="h-screen">
         <div className="w-full h-[900px] bg-black">
           <div className=" lg:w-full overflow-hidden  sm:w-full w-full md:w-full  lg:h-[1200px] md:h-[1200px] sm:h-[1400px] h-[1400px] bg-black">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex justify-between w-full md:hidden">
               <div className="w-12 h-12 ml-3 mt-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user  w-6 h-6  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><button className="rounded-full py-2 px-5 border mr-3 mt-3 border-yellow-500 text-white hover:bg-yellow-500 hover:text-black transition-all">Logout</button>
                  </div>
                <div className="w-12 h-12  md:flex bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-6 h-6  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
                <div class="flex flex-col items-center gap-3 w-full md:w-auto"><h1 class="text-yellow-500 text-2xl font-bold text-center">Yuu System</h1><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:w-full md:w-auto w-full p-4"><div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500">
                 <div class="flex items-center   justify-between gap-4"><p class="text-yellow-500 text-sm">Total Investment</p><p class="text-xl font-bold text-white">$1352</p></div></div><div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500"><div class="flex items-center justify-between gap-4"><p class="text-yellow-500 text-sm">Active Members</p><p class="text-xl font-bold text-white">   10</p></div></div></div></div><button class="rounded-full hidden sm:block sm:mr-4 lg:mr-10 py-2 px-5 border border-yellow-500 hover:bg-yellow-500 text-white hover:text-black transition-all">Logout</button></div>


            <div className="lg:flex">
           <div className="lg:w-72 md:w-[600px] sm:w-[630px]  h-52  flex flex-col mt-6 lg:ml-3 border md:ml-16 ml-5  text-white text-[19px] border-gray-800 rounded-xl">
            <Link to="/Ranking">
              <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black text-white font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy w-5 h-5" aria-hidden="true"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path></svg>
              <span>Rankings</span></button></Link>
              <Link to="/Transaction">
              <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black   text-white font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-history w-5 h-5" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>
              <span>Transaction</span></button></Link>
              <Link to="/profile">
             <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black    text-white font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-5 h-5" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg><span>Profile</span></button></Link>
       
       
          </div>



        

          
        
            <div className="flex flex-col ">
            <h1 className="text-5xl text-yellow-500 font-bold lg:ml-20 sm:ml-5 ml-3 mt-10 absolute">Profile</h1>
            <div className="lg:w-[700px] md:w-[700px] sm:w-[600px] w-[300px] lg:h-72 h-96 border rounded-xl border-yellow-500  mt-28 lg:ml-20 ml-3">
              <h1 className="text-white text-[20px] font-bold ml-5 mt-5">Personal Information</h1>
              <div className="flex flex-row ">
                 <div className="w-20 h-20 sm:hidden hidden ml-4 mt-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full lg:flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user  w-10 h-10  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
              
                  <div>
                    <h3 className="text-2xl mt-7 ml-4 text-white font-bold">Ramal</h3>
                    <div className="flex items-center gap-2 text-gray-400">
                      <span className="text-sm ml-4">ID:</span>
                    <span className="text-yellow-400 font-mono">68a16c2ad64c8114d3bb0303</span>
                    <button className="hover:text-white transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy w-4 h-4" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                      </button>
                      </div>
                      </div>
                        </div>
                     <div className="lg:flex lg:flex-row sm:flex sm:flex-col flex flex-col md:flex-col md:flex gap-4 ">
                      <div>
                      <label className="block text-sm ml-3 text-gray-400 mb-2">Full Name</label>
                      <input disabled="" className="lg:w-[300px] md:w-[600px] sm:w-[550px] w-[270px] bg-[#212124] text-gray-400 ml-3 border border-[#3a3a3f] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 disabled:opacity-50" type="text" value="Ramal"/>
                     </div>
                     <div>
                      <label className="block text-sm ml-2 text-gray-400 mb-2">Email</label>
                     <div className="relative">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
                      
                      <input disabled="" className="lg:w-[300px] md:w-[600px] sm:w-[550px] w-[270px] bg-[#212124] text-gray-400 border border-[#3a3a3f] rounded-lg lg:pl-10 pl-7 ml-3 pr-4 py-3 focus:outline-none focus:border-yellow-500 disabled:opacity-50" type="email" value="ramalmurtaza@gmail.com"/></div></div></div>


                   <div className="bg-[#0B0B0C] text-white mt-24 border border-yellow-500 backdrop-blur-sm rounded-2xl   p-6">
                    <h2 className="text-xl font-bold mb-6">Security Settings</h2>
                    <div className="space-y-4">
                      <div className="p-4 bg-[#222224] rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock  w-6 h-6 text-yellow-400" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg><p class="font-semibold">Change Password</p></div></div><div class="space-y-3"><div class="relative"><input placeholder="New Password" class="w-full bg-white border border-[#38383c] rounded-lg px-4 text-black py-2 focus:outline-none focus:border-yellow-500" type="password" value="12345678"/>
                            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-500"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye w-5 h-5" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
                            </button>
                            </div>
                            <button className="w-full bg-yellow-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition-all">Update Password</button>
                            </div>
                            </div>
                            </div>
                            </div>
                      </div>
             
                      </div>

                
                      </div>
                      </div>

                   
                 
    
        

       

      

        </div>
        </div>
          </div>
        

        






    
    
  )

}



export default Profile;