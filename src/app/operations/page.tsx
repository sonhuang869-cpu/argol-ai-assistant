'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import Badge from '@/components/ui/Badge';
import { PlusIcon, FilterIcon, ArchiveIcon, EditIcon } from '@/components/icons';
import { operations, Operation } from '@/data/mockData';

export default function OperationsPage() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedOp, setSelectedOp] = useState<Operation | null>(null);

  const filteredOps = filter === 'all'
    ? operations
    : operations.filter(o => o.estado === filter);

  const statusColors: Record<string, 'warning' | 'info' | 'success' | 'error' | 'default'> = {
    'A CERRAR': 'warning',
    'En Proceso': 'info',
    'Concretada': 'success',
    'Rechazada': 'error',
    'Archivada': 'default',
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Operaciones</h1>
            <p className="text-slate-500">Gestión y monitoreo de operaciones comerciales</p>
          </div>
          <button className="btn-gradient flex items-center gap-2">
            <PlusIcon className="w-5 h-5" />
            Nueva Operación
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-slate-500">
            <FilterIcon className="w-5 h-5" />
            <span className="text-sm font-medium">Filtrar:</span>
          </div>
          {['all', 'A CERRAR', 'En Proceso', 'Concretada', 'Rechazada'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === status
                  ? 'bg-gradient-primary text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {status === 'all' ? 'Todas' : status}
              <span className="ml-2 opacity-75">
                ({status === 'all' ? operations.length : operations.filter(o => o.estado === status).length})
              </span>
            </button>
          ))}
        </div>

        {/* Operations Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="table-header">ID</th>
                  <th className="table-header">Cliente</th>
                  <th className="table-header">CUIT</th>
                  <th className="table-header">Monto</th>
                  <th className="table-header">Tasa</th>
                  <th className="table-header">Plazo</th>
                  <th className="table-header">Comisión</th>
                  <th className="table-header">Estado</th>
                  <th className="table-header">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredOps.map((op) => (
                  <tr
                    key={op.id}
                    className="hover:bg-slate-50 cursor-pointer"
                    onClick={() => setSelectedOp(op)}
                  >
                    <td className="table-cell font-medium text-primary-600">{op.id}</td>
                    <td className="table-cell">
                      <div>
                        <p className="font-medium text-slate-800">{op.cliente}</p>
                        <p className="text-xs text-slate-500">{op.rubro}</p>
                      </div>
                    </td>
                    <td className="table-cell font-mono text-sm">{op.cuit}</td>
                    <td className="table-cell font-medium">
                      ${(op.monto / 1000000).toFixed(2)}M
                    </td>
                    <td className="table-cell">{op.tasa}%</td>
                    <td className="table-cell">{op.plazo} días</td>
                    <td className="table-cell">{op.comision}%</td>
                    <td className="table-cell">
                      <Badge variant={statusColors[op.estado]}>
                        {op.estado}
                      </Badge>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-primary-600"
                          onClick={(e) => { e.stopPropagation(); }}
                        >
                          <EditIcon className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-yellow-600"
                          onClick={(e) => { e.stopPropagation(); }}
                        >
                          <ArchiveIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Operation Detail Modal */}
        {selectedOp && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedOp(null)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-800">Detalle de Operación</h2>
                  <Badge variant={statusColors[selectedOp.estado]}>{selectedOp.estado}</Badge>
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">ID Operación</p>
                    <p className="font-semibold text-primary-600">{selectedOp.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Cliente</p>
                    <p className="font-semibold text-slate-800">{selectedOp.cliente}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">CUIT</p>
                    <p className="font-mono">{selectedOp.cuit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Rubro</p>
                    <p>{selectedOp.rubro}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Monto</p>
                    <p className="font-semibold text-2xl gradient-text">
                      ${(selectedOp.monto / 1000000).toFixed(2)}M
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Tasa</p>
                    <p className="font-semibold text-xl">{selectedOp.tasa}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Plazo</p>
                    <p>{selectedOp.plazo} días</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Comisión</p>
                    <p>{selectedOp.comision}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Fecha Creación</p>
                    <p>{selectedOp.fechaCreacion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Vencimiento</p>
                    <p>{selectedOp.fechaVencimiento}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-2">Comentarios</p>
                  <p className="p-3 bg-slate-50 rounded-lg text-slate-700">{selectedOp.comentarios}</p>
                </div>
                <div className="flex gap-3">
                  <button className="btn-gradient flex-1">Actualizar Estado</button>
                  <button className="btn-outline flex-1" onClick={() => setSelectedOp(null)}>Cerrar</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
