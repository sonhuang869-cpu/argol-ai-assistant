export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-4 px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
        <p>&copy; 2026 Argol AI Assistant. Todos los derechos reservados.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary-600 transition-colors">
            Documentación API
          </a>
          <a href="#" className="hover:text-primary-600 transition-colors">
            Soporte
          </a>
          <span className="text-slate-300">|</span>
          <span className="text-xs">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
