'use client';

import Image from 'next/image';
import { MenuIcon, BellIcon, SearchIcon } from '../icons';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        {/* Left: Menu & Search */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-slate-100 lg:hidden"
          >
            <MenuIcon className="w-6 h-6 text-slate-600" />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-lg px-4 py-2 w-80">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar operaciones, clientes..."
              className="bg-transparent outline-none text-sm text-slate-600 w-full placeholder:text-slate-400"
            />
            <kbd className="hidden lg:inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-400 bg-white rounded border border-slate-200">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-slate-100">
            <BellIcon className="w-6 h-6 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User */}
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-700">Admin Argol</p>
              <p className="text-xs text-slate-500">Administrador</p>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
              alt="User"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
