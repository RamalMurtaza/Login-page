import { useState } from "react";
import { Link } from "react-router";

const Transaction = () => {
  const [showModal, setShowModal] = useState(false);
   const [username, setUsername] = useState('');
  const [amount, setAmount] = useState('');
  const [depositConfirmed, setDepositConfirmed] = useState(false);


  const handleImage = () => {
    setShowModal(true);
  };
 const handleClose = () => {
    setShowModal(false);
    setUsername('');
    setAmount('');
    setDepositConfirmed(false);
  };

  const handleConfirmDeposit = () => {
    if (username.trim() === '' || amount.trim() === '' || Number(amount) <= 0) {
      alert('Please enter a valid username and amount');
      return;
    }

    setDepositConfirmed(true);
  };
  
  return (
    <div>
       
      <div className="h-screen ">

       <div className=" lg:w-full  sm:w-full w-full md:w-full lg:h-[1700px] overflow-hidden md:h-[2200px] sm:h-[2300px] h-[2300px] bg-black">

         <div className="flex flex-col md:flex-row items-center justify-between gap-4">
         <div className="flex justify-between w-full md:hidden relative">
                  
         <img className="w-24 h-24 fixed right-4 top-[520px]"
         src="src/download.png"
         alt="Deposit"
         onClick={handleImage} />
      
          <div className="w-12 h-12 ml-3 mt-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user  w-6 h-6  text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><button className="rounded-full py-2 px-5 border mr-3 mt-3 border-yellow-500 text-white hover:bg-yellow-500 hover:text-black transition-all">Logout</button>
          </div>
           <div className="w-12 h-12  md:flex bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-6 h-6 text-black" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
           <div class="flex flex-col items-center gap-3 w-full md:w-auto"><h1 class="text-yellow-500 text-2xl font-bold text-center">Yuu System</h1><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:w-full md:w-auto w-full p-4"><div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500">
           <div class="flex items-center   justify-between gap-4">
            <p class="text-yellow-500 text-sm">Total Investment</p>
            <p class="text-xl font-bold text-white">$1352</p></div></div>
            <div class="bg-[#0B0B0C] py-3 px-6 rounded-full border border-yellow-500"><div class="flex items-center justify-between gap-4"><p class="text-yellow-500 text-sm">Active Members</p><p class="text-xl font-bold text-white">   10</p></div></div></div></div><button class="rounded-full hidden sm:block sm:mr-4 lg:mr-10 py-2 px-5 border border-yellow-500 hover:bg-yellow-500 text-white hover:text-black transition-all">Logout</button></div>


            <div className="lg:flex">
           <div className="lg:w-72 md:w-[600px] sm:w-[630px]  h-52  flex flex-col mt-6 lg:ml-3 ml-5 border md:ml-16   text-white text-[19px] border-gray-800 rounded-xl">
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
              <h1 className="text-5xl text-yellow-500 font-bold lg:ml-20  md:ml-20 sm:ml-10 ml-5 lg:mt-10 md:mt-10 sm:mt-5 mt-5 absolute">
                Transaction{" "}
              </h1>

              <p className="text-[17px] text-gray-400 lg:ml-20 md:ml-20 sm:ml-10 ml-5 mt-24">
                View all member transactions and manage deposits
              </p>

              <div className="lg:flex lg:flex-row md:flex sm:flex flex flex-col ">
                <div className="sm:w-[500px] lg:w-[300px] md:w-[600px] w-[300px] flex  rounded-full sm:ml-10 ml-3 mt-7 h-[73px] border border-yellow-500">
                  <h1 className="text-[17px] text-gray-500 mt-5 ml-5">
                    TotalVolume
                  </h1>
                  <p className="text-[23px] sm:ml-40 lg:ml-24 ml-24 font-bold mt-4 text-yellow-500">
                    $1352
                  </p>
                </div>

                <div className="sm:w-[500px] lg:w-[300px] w-[300px] md:w-[600px] rounded-full flex  sm:ml-10 ml-3 sm:mt-7 mt-2 h-[73px] border border-yellow-500">
                  <h1 className="text-[17px] text-gray-500 mt-5 ml-5">
                    DepositToday
                  </h1>
                  <p className="text-[23px] sm:ml-48 lg:ml-24 ml-24 font-bold mt-4 text-green-500">
                    $0
                  </p>
                </div>

                <div className="sm:w-[500px] lg:w-[440px] w-[300px] md:w-[600px] flex gap-2 justify-center rounded-xl sm:ml-10 lg:ml-2 ml-3 sm:mt-7 mt-2 h-[73px] hover:bg-yellow-300 bg-yellow-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-credit-card mt-5 w-6 h-6"
                    aria-hidden="true"  >
                    <rect width="20" height="14" x="2" y="5" rx="2"></rect>
                    <line x1="2" x2="22" y1="10" y2="10"></line>
                  </svg>
                  <h1 className="text-[17px] text-black font-bold text-center mt-5">
                    Make Deposit
                  </h1>
                </div>
              </div>



              <div class="overflow-x-auto lg:w-[1100px] w-[300px]  md:w-[700px] sm:w-[600px] border rounded-xl border-yellow-500 lg:mt-6 sm:mt-10 mt-10 lg:ml-14 ml-4 ">
                <table class="sm:w-[1100px] lg:w-[1100px] w-[700px]  ">
                  <thead class="">
                    <tr class="bg-[#181818] border-b border-[#2a2a2a]">
                      <th class="px-6 py-4 text-left text-sm font-semibold text-gray-400">Transaction ID</th>
                      <th class="px-6 py-4 text-left text-sm font-semibold text-gray-400">Member</th>
                      <th class="px-6 py-4 text-left text-sm font-semibold text-gray-400">Amount</th>
                      <th class="px-6 py-4 text-left text-sm font-semibold text-gray-400">Date</th>
                      </tr></thead>
                      <tbody>
                        <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                        <td class="px-6 py-4">
                          <span class="text-gray-400">#5132035267</span></td>
                          <td class="px-6 py-4">
                            <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-gray-700 text-white rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">hussein</span>
                            </div></td>
                            <td class="px-6 py-4">
                              <span class="font-bold text-yellow-400">$7889978</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 19, 2025</span>
                              </div></td></tr>
                              <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                              <td class="px-6 py-4"><span class="text-gray-400">#4578846846</span></td><td class="px-6 py-4"><div class="flex items-center gap-3">
                                <div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                </div><span class="font-semibold text-white">hussein</span></div>
                                </td>
                                <td class="px-6 py-4">
                                  <span class="font-bold text-yellow-400">$4000000</span></td>
                                  <td class="px-6 py-4">
                                    <div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 19, 2025</span>
                                    </div></td></tr>
                                    <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4">
                                   
                        <span class="text-gray-400">#4766662872</span>
                        </td><td class="px-6 py-4">
                          <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-gray-700 text-white rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">hussein</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$10000</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg>
                            
                            <span class="text-sm"> Aug 19, 2025</span>
                            </div>
                            </td>
                            </tr>
                            <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                            <td class="px-6 py-4">
                              <span class="text-gray-400">#4767279192</span>
                              </td>
                              <td class="px-6 py-4">
                          <div class="flex items-center gap-3">
                        <div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">furqan dev</span>
                          </div></td>
                           <td class="px-6 py-4">
                          <span class="font-bold text-yellow-400">$500</span>
                        </td>
                        <td class="px-6 py-4">
                       <div class="flex items-center gap-2 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg>
                        <span class="text-sm">  Aug 16, 2025</span>
                          </div></td></tr>
                            <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#4610449905</span></td>
                            <td class="px-6 py-4">
                             <div class="flex items-center gap-3">
                             <div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font- text-white">furqan dev</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 16, 2025</span>
                             </div></td></tr>
                  <tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                                 <td class="px-6 py-4"><span class="text-gray-400">#4370695768</span></td><td class="px-6 py-4"><div class="flex items-center gap-3">
                         <div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Shahzaib</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$13</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 16, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#5587950314</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#6340830251</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#6321871313</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#6357540808</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#6266712609</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#4438574957</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#5271218066</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Muhammad Furqan</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$100</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#5982322779</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Shahzaib</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$13</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#4351424058</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Shahzaib</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$13</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr><tr class="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"><td class="px-6 py-4"><span class="text-gray-400">#6031695218</span></td><td class="px-6 py-4"><div class="flex items-center gap-3"><div class="w-10 h-10 text-white bg-gray-700 rounded-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div><span class="font-semibold text-white">Shahzaib</span></div></td><td class="px-6 py-4"><span class="font-bold text-yellow-400">$13</span></td><td class="px-6 py-4"><div class="flex items-center gap-2 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true"><path d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10"></circle></svg><span class="text-sm">  Aug 15, 2025</span></div></td></tr></tbody></table></div>

            
              </div>
       
               {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0B0B0C] rounded-2xl p-6 w-full max-w-md border border-gray-800 text-white">
            {depositConfirmed ? (
              
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-green-400">Deposit Confirmed</h2>
                <p className="text-gray-300">
                  Thank you, <strong>{username}</strong>. Your deposit of <strong>${amount}</strong> has been successfully confirmed.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 w-full bg-gray-800 hover:bg-gray-700 py-3 rounded-lg transition-all"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-4">Make a Deposit</h2>
                <div className="space-y-4">
      
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Username</label>
                    <input
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-[#0B0B0C] border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 text-white"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Amount</label>
                    <div className="relative w-full">
                      <svg xmlns="http://www.w3.org/2000/svg"
                        className="lucide lucide-dollar-sign absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <line x1="12" x2="12" y1="2" y2="22" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                      <input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-[#0B0B0C] border border-gray-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-yellow-500 text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleClose}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-lg transition-all"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleConfirmDeposit}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold py-3 rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition-all"
                  >
                    Confirm Deposit
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
    </div>
    </div>
    </div>
    
  );
};

export default Transaction;
