'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import Badge from '@/components/ui/Badge';
import { PlusIcon, SearchIcon, EditIcon, DollarIcon, AlertIcon } from '@/components/icons';
import { entities, Entity } from '@/data/mockData';

export default function EntitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [quotaInput, setQuotaInput] = useState('');

  const filteredEntities = entities.filter(e =>
    e.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.cuit.includes(searchTerm)
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Entidades / Clientes</h1>
            <p className="text-slate-500">Gestión de clientes, cuotas y contexto comercial</p>
          </div>
          <button className="btn-gradient flex items-center gap-2">
            <PlusIcon className="w-5 h-5" />
            Nueva Entidad
          </button>
        </div>

        {/* Search */}
        <div className="card">
          <div className="flex items-center gap-3 bg-slate-100 rounded-lg px-4 py-3">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre o CUIT..."
              className="bg-transparent outline-none text-slate-700 w-full placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Entities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEntities.map((entity) => (
            <div
              key={entity.id}
              className="card cursor-pointer hover:border-primary-200 border border-transparent"
              onClick={() => setSelectedEntity(entity)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-slate-800">{entity.nombre}</h3>
                  <p className="text-sm text-slate-500 font-mono">{entity.cuit}</p>
                </div>
                <Badge variant={
                  entity.estado === 'Activo' ? 'success' :
                  entity.estado === 'Inactivo' ? 'warning' : 'info'
                }>
                  {entity.estado}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Rubro</p>
                  <p className="font-medium text-slate-800">{entity.rubro}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Scoring</p>
                  <p className="font-bold text-primary-600">{entity.scoring}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Operaciones</p>
                  <p className="font-medium text-slate-800">{entity.totalOperaciones}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Tasa Prom.</p>
                  <p className="font-medium text-slate-800">{entity.tasaPromedio}%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg mb-4">
                <div>
                  <p className="text-xs text-slate-500">Cuota Mensual</p>
                  <p className="font-bold text-secondary-600">
                    ${(entity.cuotaMensual / 1000000).toFixed(1)}M
                  </p>
                </div>
                <DollarIcon className="w-6 h-6 text-secondary-400" />
              </div>

              {entity.alertas.length > 0 && (
                <div className="space-y-2">
                  {entity.alertas.map((alerta, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-yellow-700 bg-yellow-50 px-3 py-2 rounded-lg">
                      <AlertIcon className="w-4 h-4" />
                      {alerta}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-400 mt-4">
                Última operación: {entity.ultimaOperacion}
              </p>
            </div>
          ))}
        </div>

        {/* Entity Detail Modal */}
        {selectedEntity && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedEntity(null)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">{selectedEntity.nombre}</h2>
                    <p className="text-slate-500 font-mono">{selectedEntity.cuit}</p>
                  </div>
                  <Badge variant={
                    selectedEntity.estado === 'Activo' ? 'success' :
                    selectedEntity.estado === 'Inactivo' ? 'warning' : 'info'
                  }>
                    {selectedEntity.estado}
                  </Badge>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold gradient-text">{selectedEntity.scoring}</p>
                    <p className="text-sm text-slate-500">Score</p>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-slate-800">{selectedEntity.totalOperaciones}</p>
                    <p className="text-sm text-slate-500">Operaciones</p>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-slate-800">{selectedEntity.tasaPromedio}%</p>
                    <p className="text-sm text-slate-500">Tasa Prom.</p>
                  </div>
                </div>

                {/* Quota Setting */}
                <div className="p-4 bg-secondary-50 rounded-lg">
                  <p className="text-sm font-medium text-slate-700 mb-3">Establecer Cuota Mensual</p>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <input
                        type="number"
                        value={quotaInput}
                        onChange={(e) => setQuotaInput(e.target.value)}
                        placeholder={(selectedEntity.cuotaMensual / 1000000).toString()}
                        className="input-field pl-8"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">M</span>
                    </div>
                    <button className="btn-gradient">Actualizar</button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Cuota actual: ${(selectedEntity.cuotaMensual / 1000000).toFixed(1)}M
                  </p>
                </div>

                {/* Alerts */}
                {selectedEntity.alertas.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-3">Alertas Activas</p>
                    <div className="space-y-2">
                      {selectedEntity.alertas.map((alerta, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-yellow-700 bg-yellow-50 px-4 py-3 rounded-lg">
                          <AlertIcon className="w-5 h-5" />
                          {alerta}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="btn-gradient flex-1 flex items-center justify-center gap-2">
                    <EditIcon className="w-4 h-4" />
                    Editar Entidad
                  </button>
                  <button className="btn-outline flex-1" onClick={() => setSelectedEntity(null)}>
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
