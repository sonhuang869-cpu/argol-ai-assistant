'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  DashboardIcon,
  OperationsIcon,
  MatchingIcon,
  LeadsIcon,
  EntitiesIcon,
  ChatIcon,
  SettingsIcon,
  CloseIcon,
  LogoIcon,
} from '../icons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: DashboardIcon },
  { href: '/operations', label: 'Operaciones', icon: OperationsIcon },
  { href: '/matching', label: 'Matching & Scoring', icon: MatchingIcon },
  { href: '/leads', label: 'Leads Proactivos', icon: LeadsIcon },
  { href: '/entities', label: 'Entidades', icon: EntitiesIcon },
  { href: '/chat', label: 'Chat AI (SQL)', icon: ChatIcon },
  { href: '/settings', label: 'Configuración', icon: SettingsIcon },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-3">
            <LogoIcon className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold gradient-text">Argol</span>
              <p className="text-xs text-slate-500">AI Assistant</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 lg:hidden"
          >
            <CloseIcon className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* AI Status */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-slate-700">IA Activa</span>
            </div>
            <p className="text-xs text-slate-500">
              Modelo: GPT-4 / Claude
            </p>
            <p className="text-xs text-slate-500">
              Cache: Actualizado
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
