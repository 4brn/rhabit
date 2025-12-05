import { useState } from 'react';

export default function Profile() {
  // immitaton of data 
  const [user, setUser] = useState({
    name: "User",
    // email: "user@student.fontys.nl",
    // role: "ICT Student",
    avatar: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
    stats: {
      completed: 42,
      streak: 7,
      total: 15
    }
  });

  return (
    // Main container (whine background, black text, centered, adaptive width)
    <div className="min-h-screen bg-white text-black font-sans w-full md:max-w-2xl mx-auto border-x border-gray-100 relative">
      
      {/* --- Profile header --- */}
      <div className="flex flex-col items-center pt-10 pb-6">
        {/* Avatar with indicator */}
        <div className="avatar online mb-4">
          <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src={user.avatar} alt="avatar" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-gray-500 text-sm">{user.email}</p>
        <div className="badge badge-ghost mt-2">{user.role}</div>
      </div>

      {/* --- STATS --- */}
      <div className="px-6 mb-8">
        <div className="grid grid-cols-3 gap-4 text-center bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100">
            <div>
                <span className="block text-2xl font-bold text-primary">{user.stats.completed}</span>
                <span className="text-xs text-gray-400 uppercase font-semibold">Done</span>
            </div>
            <div className="border-x border-gray-200">
                <span className="block text-2xl font-bold text-orange-500">🔥 {user.stats.streak}</span>
                <span className="text-xs text-gray-400 uppercase font-semibold">Streak</span>
            </div>
            <div>
                <span className="block text-2xl font-bold text-black">{user.stats.total}</span>
                <span className="text-xs text-gray-400 uppercase font-semibold">Habits</span>
            </div>
        </div>
      </div>

      {/* --- Menu Setting --- */}
      <div className="px-4 space-y-2">
        <h3 className="font-bold text-lg mb-2 ml-2">Settings</h3>
        
        {/* Button 1 */}
        <button className="flex items-center w-full p-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-500 mr-4 shadow-sm">
             User {/* Icon */}
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
          </div>
          <span className="flex-1 text-left font-medium">Account Info</span>
          <span className="text-gray-400">›</span>
        </button>

        {/* Button 2 */}
        <button className="flex items-center w-full p-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-purple-500 mr-4 shadow-sm">
             Bell {/* Icon */}
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>
          </div>
          <span className="flex-1 text-left font-medium">Notifications</span>
          <div className="badge badge-sm badge-secondary">2</div>
        </button>

        {/* Button log out */}
        <button className="flex items-center w-full p-4 mt-6 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-3"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" /></svg>
           <span className="font-bold">Log Out</span>
        </button>
      </div>

    </div>
  );
}