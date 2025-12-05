import { useState } from 'react';
import { Camera, UserPen, LogOut, Settings } from 'lucide-react'; // Settings Icon

export default function Profile() {
  const [user, setUser] = useState({
    name: "User",
    avatar: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
    stats: {
      completed: 42,
      streak: 7,
      total: 15
    }
  });

  return (
      // Main Container for Profile Page
    <div className="min-h-screen bg-white text-black font-sans w-full md:max-w-2xl mx-auto border-x border-gray-100 relative pb-10">
      
      {/* Header */}
      <div className="flex flex-col items-center pt-12 pb-6">
        <div className="avatar mb-4">
          <div className="w-28 rounded-full ring ring-gray-100 ring-offset-base-100 ring-offset-2">
            <img src={user.avatar} alt="avatar" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
      </div>

      {/* Statistic */}
      <div className="px-6 mb-6">
        <div className="grid grid-cols-3 gap-4 text-center bg-gray-50 p-5 rounded-3xl shadow-sm border border-gray-100">
            <div>
                <span className="block text-2xl font-bold text-primary">{user.stats.completed}</span>
                <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Done</span>
            </div>
            <div className="border-x border-gray-200">
                <span className="block text-2xl font-bold text-orange-500">🔥 {user.stats.streak}</span>
                <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Streak</span>
            </div>
            <div>
                <span className="block text-2xl font-bold text-black">{user.stats.total}</span>
                <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Habits</span>
            </div>
        </div>
      </div>

      {/* Menu of actions */}
      <div className="px-6 space-y-3">
        
        {/* Change Avatar */}
        <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-500 mr-4 shadow-sm">
             <Camera className="w-5 h-5" />
          </div>
          <span className="flex-1 text-left font-semibold text-gray-700">Change Avatar</span>
        </button>

        {/* Change Nickname */}
        <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-purple-500 mr-4 shadow-sm">
             <UserPen className="w-5 h-5" />
          </div>
          <span className="flex-1 text-left font-semibold text-gray-700">Change Nickname</span>
        </button>

        {/* App Settings */}
        <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-500 mr-4 shadow-sm">
             <Settings className="w-5 h-5" />
          </div>
          <span className="flex-1 text-left font-semibold text-gray-700">App Settings</span>
        </button>

        {/* Space befor elog out button */}
        <div className="h-4"></div>

        {/* Log Out */}
        <button className="flex items-center justify-center w-full p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 active:scale-95 transition-all font-bold">
           <LogOut className="w-5 h-5 mr-2" />
           Log Out
        </button>
      </div>

    </div>
  );
}