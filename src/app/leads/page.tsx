'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import Badge from '@/components/ui/Badge';
import { ClockIcon, CalendarIcon, TrendUpIcon, ChevronRightIcon } from '@/components/icons';
import { proactiveLeads, entities } from '@/data/mockData';

export default function LeadsPage() {
  const leadsByType = {
    Estacionalidad: proactiveLeads.filter(l => l.tipo === 'Estacionalidad'),
    Inactividad: proactiveLeads.filter(l => l.tipo === 'Inactividad'),
    Oportunidad: proactiveLeads.filter(l => l.tipo === 'Oportunidad'),
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Leads Proactivos</h1>
            <p className="text-slate-500">Alertas inteligentes de inactividad y estacionalidad</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-500">
              Última detección: <span className="font-medium text-slate-700">Hace 1 hora</span>
            </div>
            <button className="btn-gradient">Ejecutar Análisis</button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="card border-l-4 border-purple-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <CalendarIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{leadsByType.Estacionalidad.length}</p>
                <p className="text-sm text-slate-500">Patrones Estacionales</p>
              </div>
            </div>
          </div>
          <div className="card border-l-4 border-orange-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <ClockIcon className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{leadsByType.Inactividad.length}</p>
                <p className="text-sm text-slate-500">Clientes Inactivos (+60 días)</p>
              </div>
            </div>
          </div>
          <div className="card border-l-4 border-green-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendUpIcon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{leadsByType.Oportunidad.length}</p>
                <p className="text-sm text-slate-500">Oportunidades</p>
              </div>
            </div>
          </div>
        </div>

        {/* Leads List */}
        <div className="space-y-6">
          {proactiveLeads.map((lead) => {
            const entity = entities.find(e => e.id === lead.entityId);

            return (
              <div
                key={lead.id}
                className={`card border-l-4 ${
                  lead.prioridad === 'Alta' ? 'border-red-500' :
                  lead.prioridad === 'Media' ? 'border-yellow-500' : 'border-blue-500'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Lead Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-800">{lead.entityName}</h3>
                      <Badge variant={
                        lead.tipo === 'Estacionalidad' ? 'primary' :
                        lead.tipo === 'Inactividad' ? 'warning' : 'success'
                      }>
                        {lead.tipo}
                      </Badge>
                      <Badge variant={
                        lead.prioridad === 'Alta' ? 'error' :
                        lead.prioridad === 'Media' ? 'warning' : 'info'
                      }>
                        Prioridad {lead.prioridad}
                      </Badge>
                    </div>
                    <p className="text-slate-600 mb-3">{lead.mensaje}</p>

                    {lead.patronDetectado && (
                      <div className="flex items-center gap-2 text-sm text-purple-600 bg-purple-50 px-3 py-2 rounded-lg inline-flex mb-3">
                        <CalendarIcon className="w-4 h-4" />
                        <span>Patrón: {lead.patronDetectado}</span>
                      </div>
                    )}

                    {lead.diasInactivo && (
                      <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 px-3 py-2 rounded-lg inline-flex mb-3">
                        <ClockIcon className="w-4 h-4" />
                        <span>{lead.diasInactivo} días sin actividad</span>
                      </div>
                    )}

                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-sm text-slate-500 mb-1">Acción Sugerida:</p>
                      <p className="text-sm font-medium text-slate-700">{lead.accionSugerida}</p>
                    </div>
                  </div>

                  {/* Entity Context */}
                  {entity && (
                    <div className="lg:w-64 p-4 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 mb-3">Contexto del Cliente</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Rubro</span>
                          <span className="font-medium">{entity.rubro}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Operaciones</span>
                          <span className="font-medium">{entity.totalOperaciones}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Tasa Promedio</span>
                          <span className="font-medium">{entity.tasaPromedio}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Scoring</span>
                          <span className="font-medium text-primary-600">{entity.scoring}</span>
                        </div>
                      </div>
                      <button className="w-full mt-4 btn-outline text-sm py-2 flex items-center justify-center gap-2">
                        Ver Cliente
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">Detectado: {lead.fechaDeteccion}</span>
                  <div className="flex gap-2">
                    <button className="text-sm text-slate-500 hover:text-slate-700 px-3 py-1">
                      Descartar
                    </button>
                    <button className="btn-gradient text-sm py-1">
                      Tomar Acción
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
