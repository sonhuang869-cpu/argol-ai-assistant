'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  OperationsIcon,
  MatchingIcon,
  LeadsIcon,
  ChatIcon,
  CheckIcon,
  ChevronRightIcon,
  LogoIcon,
  DatabaseIcon,
  AIIcon,
} from '@/components/icons';

export default function LandingPage() {
  const features = [
    {
      icon: <OperationsIcon className="w-8 h-8" />,
      title: 'Gestión de Operaciones',
      description: 'Monitoreo de estados, archivado automático y análisis de tasas, plazos y comisiones.',
    },
    {
      icon: <LeadsIcon className="w-8 h-8" />,
      title: 'Inteligencia Proactiva',
      description: 'Alertas de inactividad, detección de patrones estacionales y memoria comercial.',
    },
    {
      icon: <MatchingIcon className="w-8 h-8" />,
      title: 'Matching & Scoring',
      description: 'Criterios de CUIT, recurrencia, filtros Big4 y sugerencias de leads por rubro.',
    },
    {
      icon: <ChatIcon className="w-8 h-8" />,
      title: 'Chat Text-to-SQL',
      description: 'Consultas en lenguaje natural con memoria de sesión y registro de historial.',
    },
  ];

  const stats = [
    { value: '156', label: 'Clientes Activos' },
    { value: '78.5%', label: 'Win Rate' },
    { value: '$11.3M', label: 'Monto en Operaciones' },
    { value: '99.9%', label: 'Uptime API' },
  ];

  const endpoints = [
    { method: 'GET', path: '/operations/active', desc: 'Operaciones activas' },
    { method: 'GET', path: '/matching/{id}', desc: 'Matching con reasoning' },
    { method: 'GET', path: '/ai/proactive-leads', desc: 'Leads proactivos' },
    { method: 'POST', path: '/ai/query', desc: 'Text-to-SQL' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <LogoIcon className="w-10 h-10" />
              <div>
                <span className="text-xl font-bold gradient-text">Argol</span>
                <span className="text-sm text-slate-500 ml-1">AI</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-primary-600 transition-colors">
                Características
              </a>
              <a href="#api" className="text-slate-600 hover:text-primary-600 transition-colors">
                API
              </a>
              <a href="#tech" className="text-slate-600 hover:text-primary-600 transition-colors">
                Stack
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="btn-outline text-sm px-4 py-2">
                Iniciar Sesión
              </Link>
              <Link href="/dashboard" className="btn-gradient text-sm px-4 py-2">
                Ver Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <AIIcon className="w-4 h-4" />
                Powered by OpenAI / Claude
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                Asistente Comercial{' '}
                <span className="gradient-text">Inteligente</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Middleware en Python con FastAPI para automatizar operaciones comerciales,
                alertas inteligentes y consultas en lenguaje natural sobre MySQL.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard" className="btn-gradient text-center">
                  Explorar Dashboard
                </Link>
                <Link href="/chat" className="btn-outline flex items-center justify-center gap-2">
                  Probar Chat AI
                  <ChevronRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                {['FastAPI', 'SQLAlchemy', 'LangChain'].map((tech, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-500" />
                    <span className="text-sm text-slate-600">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                  alt="Dashboard Analytics"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent" />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center">
                    <LeadsIcon className="w-6 h-6 text-secondary-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">5</p>
                    <p className="text-sm text-slate-500">Alertas Proactivas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-slate-300 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
              Funcionalidades{' '}
              <span className="gradient-text">Clave</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Sistema completo para la gestión inteligente de operaciones comerciales con IA.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card group hover:border-primary-200 border border-transparent"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4 group-hover:bg-gradient-primary group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section id="api" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                Endpoints{' '}
                <span className="gradient-text">API RESTful</span>
              </h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                API completa con FastAPI para integración con sistemas existentes.
                Incluye caching inteligente y gestión segura de API Keys.
              </p>
              <div className="mt-8 space-y-4">
                {endpoints.map((endpoint, index) => (
                  <div key={index} className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm">
                    <span className={`px-3 py-1 rounded text-xs font-bold ${
                      endpoint.method === 'GET' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-sm text-slate-600 font-mono">{endpoint.path}</code>
                    <span className="text-sm text-slate-400 ml-auto">{endpoint.desc}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/settings" className="btn-gradient">
                  Ver Documentación API
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=600&fit=crop"
                alt="Code"
                width={800}
                height={600}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech" className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
            Stack <span className="gradient-text">Tecnológico</span>
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Python', icon: <DatabaseIcon className="w-8 h-8" /> },
              { name: 'FastAPI', icon: <CodeIcon className="w-8 h-8" /> },
              { name: 'SQLAlchemy', icon: <DatabaseIcon className="w-8 h-8" /> },
              { name: 'OpenAI/Claude', icon: <AIIcon className="w-8 h-8" /> },
            ].map((tech, index) => (
              <div key={index} className="card flex flex-col items-center gap-3">
                <div className="text-primary-600">{tech.icon}</div>
                <span className="font-medium text-slate-700">{tech.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="btn-gradient">
              Ver Demo Completo
            </Link>
            <button className="btn-outline">Contactar</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <LogoIcon className="w-10 h-10" />
              <div>
                <span className="text-xl font-bold">Argol AI</span>
                <p className="text-sm text-slate-400">Commercial Intelligence</p>
              </div>
            </div>
            <p className="text-slate-400">
              &copy; 2026 Argol AI Assistant. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const CodeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16,18 22,12 16,6" />
    <polyline points="8,6 2,12 8,18" />
  </svg>
);
