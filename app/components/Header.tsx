import Image from "next/image";
import { User } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-linear-to-r from-purple-950 via-purple-900 to-purple-950 border-b border-purple-700/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="shrink-0">
            <Image
              src="/TOOFAN3.webp"
              alt="TOOFAN Gaming"
              width={120}
              height={40}
              className="h-8 w-auto sm:h-10 md:h-12 hover:scale-105 transition-transform duration-200"
              priority
            />
          </div>

          {/* User Profile Icon */}
          <div className="flex items-center">
            <button 
              className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-800/50 hover:bg-purple-700/70 border-2 border-purple-500/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
              aria-label="User Profile"
            >
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

