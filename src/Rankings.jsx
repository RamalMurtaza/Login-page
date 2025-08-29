    import { Link } from "react-router";

const Rankings =() =>{
  return(
        <> 
      <div className="h-screen">
        <div className=" lg:w-full  sm:w-full overflow-hidden lg:h-[737px] md:h-[1300px] sm:h-[1500px] h-[1200px]  bg-black">

               <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex justify-between w-full md:hidden ">
                  <div className="w-12 h-12 ml-3 mt-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user  w-6 h-6  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><button className="rounded-full py-2 px-5 border mr-3 mt-3 border-yellow-500 text-white hover:bg-yellow-500 hover:text-black transition-all">Logout</button>
                  </div>
                  <div className="w-12 h-12  ml-10 md:flex bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-6 h-6  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
                  <div class="flex flex-col items-center mt-5 gap-3 w-full md:w-auto"><h1 class="text-yellow-500 text-2xl font-bold text-center">Yuu System</h1><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:w-full md:w-auto w-full p-4"><div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500">
                 <div class="flex items-center   justify-between gap-4"><p class="text-yellow-500 text-sm">Total Investment</p><p class="text-xl font-bold text-white">$1352</p></div></div><div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500"><div class="flex items-center justify-between gap-4"><p class="text-yellow-500 text-sm">Active Members</p><p class="text-xl font-bold text-white">   10</p></div></div></div></div><button class="rounded-full hidden sm:block sm:mr-4 lg:mr-10 py-2 px-5 border border-yellow-500 hover:bg-yellow-500 text-white hover:text-black transition-all">Logout</button></div>


            <div className="lg:flex">
           <div className="lg:w-72 md:w-[600px] sm:w-[630px]  h-52  flex flex-col mt-6 lg:ml-3 border ml-5 md:ml-16   text-white text-[19px] border-gray-800 rounded-xl">
            <Link to="/Ranking">
              <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black text-white font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy w-5 h-5" aria-hidden="true"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path></svg>
              <span>Rankings</span></button></Link>
              <Link to="/Transaction">
              <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black   text-white font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-history w-5 h-5" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>
              <span>Transaction</span></button></Link>
              <Link to="/profile">
              <button className="lg:w-60 md:w-[500px] sm:w-[550px] w-[260px] mt-3 ml-6 flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-yellow-500 hover:text-black text-white font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy w-5 h-5" aria-hidden="true"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path></svg>
              <span>Profile</span></button></Link>
       
          </div>

            <div className="flex flex-col ">
            <h1 className="text-5xl text-yellow-500 font-bold lg:ml-20 ml-3 mt-10 absolute">Rankings </h1>
        

         <div className="flex-col lg:flex lg:flex-row md:flex sm:flex sm:gap-4">
          <div className="sm:w-[520px] md:w-[720px] lg:w-[360px]  w-[300px] h-[220px] bg-gray-800 mt-32  ml-3 sm:ml-10  border-2 rounded-xl border-gray-700 hover:border-gray-500 transition-all hover:scale-105 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-600/20 to-transparent  rounded-full -mr-16 -mt-16"></div>
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full mt-7 bg-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-medal w-10 h-10 ml-5 mt-5 text-gray-800" aria-hidden="true"><path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"></path><path d="M11 12 5.12 2.2"></path><path d="m13 12 5.88-9.8"></path><path d="M8 7h8"></path><circle cx="12" cy="17" r="5"></circle><path d="M12 18v-2h-.5"></path></svg>
          </div>
          </div>
          <h1 className="text-2xl text-center font-bold text-white">Sarah Williams</h1>
          <h1 className="text-2xl text-center font-bold text-white">$2,340,000</h1>
            </div>

            <div className="sm:w-[520px] md:w-[720px] lg:w-[360px] w-[300px] h-[270px] bg-yellow-950 lg:ml-0 sm:ml-10 ml-3  lg:mt-20 sm:mt-5 md:mt-2 mt-3 border-2 rounded-xl border-yellow-700 hover:border-yellow-500 transition-all hover:scale-105 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-yellow-400/20 to-transparent  rounded-full -mr-16 -mt-16"></div>
          <div className="flex justify-center">
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-crown w-12 h-12 text-yellow-400 animate-pulse" aria-hidden="true"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"></path><path d="M5 21h14"></path></svg></div> 
           <div className="w-24 h-24 rounded-full mt-16 bg-yellow-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trophy w-12 h-12 ml-6 mt-5 text-black" aria-hidden="true"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path></svg>
          </div>
        </div>
             <h1 className="text-2xl text-center font-bold text-white">Alexander Chen</h1>
          <h1 className="text-3xl text-center font-bold text-yellow-500">$2,850,000</h1>
            </div>




              <div className=" sm:w-[520px] md:w-[720px] lg:w-[360px] w-[300px] h-[220px] bg-red-950 lg:mt-32 sm:mt-3 mt-3 sm:ml-10 ml-3 lg:ml-0  border-2 rounded-xl border-red-700 hover:border-red-500 transition-all hover:scale-105 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-600/20 to-transparent  rounded-full -mr-16 -mt-16"></div>
               <div className="w-20 h-20 rounded-full lg:ml-32 sm:ml-52  md:ml-80 ml-28 mt-9 bg-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-award w-16 h-16 text-white pt-4 ml-2 " aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
          </div>
          <h1 className="text-2xl text-center font-bold text-white">Muhammad Ali</h1>
          <h1 className="text-2xl text-center font-bold text-orange-500">$1,980,000</h1>
          </div>
        </div>
       </div>
      </div>
              


  </div>
   </div>
    
        </>
  )

}

export default Rankings;