'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { DatabaseIcon, AIIcon, CodeIcon, SettingsIcon, RefreshIcon } from '@/components/icons';
import { apiEndpoints } from '@/data/mockData';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('api');

  const tabs = [
    { id: 'api', label: 'Documentación API', icon: CodeIcon },
    { id: 'database', label: 'Base de Datos', icon: DatabaseIcon },
    { id: 'ai', label: 'Configuración IA', icon: AIIcon },
    { id: 'system', label: 'Sistema', icon: SettingsIcon },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Configuración</h1>
          <p className="text-slate-500">Gestión del sistema y documentación API</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Tabs Sidebar */}
          <div className="lg:w-64">
            <div className="card p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-primary text-white'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Endpoints API</h2>
                  <p className="text-slate-600 mb-6">
                    API RESTful desarrollada con FastAPI para integración con sistemas externos.
                  </p>

                  <div className="space-y-4">
                    {apiEndpoints.map((endpoint, index) => (
                      <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
                        <div className="flex items-center gap-4 p-4 bg-slate-50">
                          <span className={`px-3 py-1 rounded text-xs font-bold ${
                            endpoint.method === 'GET' ? 'bg-green-100 text-green-700' :
                            endpoint.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                            endpoint.method === 'PATCH' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {endpoint.method}
                          </span>
                          <code className="font-mono text-slate-800">{endpoint.path}</code>
                        </div>
                        <div className="p-4">
                          <p className="text-sm text-slate-600 mb-3">{endpoint.description}</p>
                          {endpoint.parameters && (
                            <div className="mb-3">
                              <p className="text-xs font-medium text-slate-500 mb-2">Parámetros:</p>
                              <div className="space-y-1">
                                {endpoint.parameters.map((param, i) => (
                                  <div key={i} className="flex items-center gap-2 text-sm">
                                    <code className="px-2 py-1 bg-slate-100 rounded text-primary-600">
                                      {param.name}
                                    </code>
                                    <span className="text-slate-400">:</span>
                                    <span className="text-slate-600">{param.type}</span>
                                    {param.required && (
                                      <span className="text-xs text-red-500">requerido</span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-500">Response:</span>
                            <code className="px-2 py-1 bg-slate-100 rounded text-secondary-600">
                              {endpoint.response}
                            </code>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'database' && (
              <div className="card">
                <h2 className="text-lg font-semibold text-slate-800 mb-6">Conexión a Base de Datos</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Host</label>
                      <input type="text" defaultValue="localhost" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Puerto</label>
                      <input type="text" defaultValue="3306" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Base de Datos</label>
                      <input type="text" defaultValue="argolar_argol" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Usuario</label>
                      <input type="text" defaultValue="argol_user" className="input-field" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-700 font-medium">Conexión establecida</span>
                  </div>
                  <button className="btn-gradient flex items-center gap-2">
                    <RefreshIcon className="w-4 h-4" />
                    Probar Conexión
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-lg font-semibold text-slate-800 mb-6">Configuración de IA</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Proveedor de IA</label>
                      <select className="input-field">
                        <option>OpenAI (GPT-4)</option>
                        <option>Anthropic (Claude)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">API Key</label>
                      <input type="password" defaultValue="sk-***************" className="input-field" />
                      <p className="text-xs text-slate-500 mt-1">Gestionada via variables de entorno (.env)</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Modelo</label>
                      <select className="input-field">
                        <option>gpt-4-turbo</option>
                        <option>gpt-4</option>
                        <option>claude-3-opus</option>
                        <option>claude-3-sonnet</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h2 className="text-lg font-semibold text-slate-800 mb-6">Cache de IA</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-800">Cache Activo</p>
                        <p className="text-sm text-slate-500">Respuestas almacenadas: 156</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-800">Invalidación Automática</p>
                        <p className="text-sm text-slate-500">Al detectar INSERT/UPDATE en MySQL</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <button className="btn-outline">Limpiar Cache</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="card">
                <h2 className="text-lg font-semibold text-slate-800 mb-6">Información del Sistema</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Versión', value: '1.0.0' },
                    { label: 'Entorno', value: 'Producción' },
                    { label: 'Python', value: '3.11' },
                    { label: 'FastAPI', value: '0.109.0' },
                    { label: 'SQLAlchemy', value: '2.0' },
                    { label: 'LangChain', value: '0.1.0' },
                  ].map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">{item.label}</span>
                      <span className="font-medium text-slate-800">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
