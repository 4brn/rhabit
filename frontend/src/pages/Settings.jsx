import { 
  Palette, 
  Type, 
  Languages, 
  Download, 
  ChevronRight, 
  Moon 
} from 'lucide-react';

export default function Settings() {
  return (
    <div className="min-h-screen bg-white text-black font-sans w-full md:max-w-2xl mx-auto border-x border-gray-100 p-6">
      
      {/* Header */}
      <h1 className="text-3xl font-bold mb-8 text-center tracking-tight">Settings</h1>

      {/* SETTINGS  */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider ml-2">App Settings</h2>
        
        <div className="space-y-3">
          {/* Button Change Theme */}
          <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100 group">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black mr-4 shadow-sm group-hover:text-primary transition-colors">
               <Palette className="w-5 h-5" />
            </div>
            <span className="flex-1 text-left font-semibold text-lg text-gray-700">Change theme</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Button Typography */}
          <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100 group">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black mr-4 shadow-sm group-hover:text-primary transition-colors">
               <Type className="w-5 h-5" />
            </div>
            <span className="flex-1 text-left font-semibold text-lg text-gray-700">Typography</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Кнопка: Language */}
          <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100 group">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black mr-4 shadow-sm group-hover:text-primary transition-colors">
               <Languages className="w-5 h-5" />
            </div>
            <span className="flex-1 text-left font-semibold text-lg text-gray-700">Language</span>
            <div className="mr-2 text-sm text-gray-400 font-medium">English</div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* IMPORT  */}
      <div>
        <h2 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider ml-2">Data Management</h2>
        
        <div className="space-y-3">
          {/* Import/Export */}
          <button className="flex items-center w-full p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all border border-gray-100 group">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black mr-4 shadow-sm group-hover:text-primary transition-colors">
               <Download className="w-5 h-5" />
            </div>
            <span className="flex-1 text-left font-semibold text-lg text-gray-700">Import / Export</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

    </div>
  );
}