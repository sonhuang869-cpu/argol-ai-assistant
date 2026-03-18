'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import Badge from '@/components/ui/Badge';
import { StarIcon, CheckIcon, AlertIcon, TrendUpIcon } from '@/components/icons';
import { matchingResults, entities } from '@/data/mockData';

export default function MatchingPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Matching & Scoring</h1>
            <p className="text-slate-500">Análisis de clientes con criterios de CUIT, recurrencia y Big4</p>
          </div>
          <button className="btn-gradient">Recalcular Scores</button>
        </div>

        {/* Top Matches */}
        <div className="grid lg:grid-cols-2 gap-6">
          {matchingResults.map((match) => (
            <div key={match.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{match.entityName}</h3>
                  <p className="text-sm text-slate-500">ID: {match.entityId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-3xl font-bold gradient-text">{match.score}</p>
                    <p className="text-xs text-slate-500">Score</p>
                  </div>
                  <StarIcon className="w-8 h-8 text-yellow-500" />
                </div>
              </div>

              {/* Reasoning */}
              <div className="p-4 bg-primary-50 rounded-lg mb-4">
                <p className="text-sm text-slate-500 mb-1">Reasoning (IA)</p>
                <p className="text-sm text-slate-700">{match.reasoning}</p>
              </div>

              {/* Factors */}
              <div className="space-y-3 mb-4">
                {match.factors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`p-1 rounded ${
                        factor.impact === 'positive' ? 'bg-green-100 text-green-600' :
                        factor.impact === 'negative' ? 'bg-red-100 text-red-600' :
                        'bg-slate-200 text-slate-600'
                      }`}>
                        {factor.impact === 'positive' ? <CheckIcon className="w-4 h-4" /> :
                         factor.impact === 'negative' ? <AlertIcon className="w-4 h-4" /> :
                         <TrendUpIcon className="w-4 h-4" />}
                      </div>
                      <span className="text-sm text-slate-600">{factor.factor}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-800">{factor.value}</span>
                  </div>
                ))}
              </div>

              {/* Suggestions */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-secondary-50 rounded-lg">
                <div>
                  <p className="text-xs text-slate-500">Tasa Sugerida</p>
                  <p className="text-xl font-bold text-secondary-600">{match.suggestedRate}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Plazo Sugerido</p>
                  <p className="text-xl font-bold text-secondary-600">{match.suggestedTerm} días</p>
                </div>
              </div>

              <button className="w-full mt-4 btn-gradient">Crear Operación</button>
            </div>
          ))}
        </div>

        {/* All Entities Scoring */}
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Ranking de Entidades</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="table-header">Posición</th>
                  <th className="table-header">Entidad</th>
                  <th className="table-header">CUIT</th>
                  <th className="table-header">Rubro</th>
                  <th className="table-header">Operaciones</th>
                  <th className="table-header">Tasa Prom.</th>
                  <th className="table-header">Score</th>
                  <th className="table-header">Estado</th>
                </tr>
              </thead>
              <tbody>
                {entities
                  .sort((a, b) => b.scoring - a.scoring)
                  .map((entity, index) => (
                    <tr key={entity.id} className="hover:bg-slate-50">
                      <td className="table-cell">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                          index === 0 ? 'bg-yellow-100 text-yellow-700' :
                          index === 1 ? 'bg-slate-200 text-slate-700' :
                          index === 2 ? 'bg-orange-100 text-orange-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="table-cell font-medium text-slate-800">{entity.nombre}</td>
                      <td className="table-cell font-mono text-sm">{entity.cuit}</td>
                      <td className="table-cell">{entity.rubro}</td>
                      <td className="table-cell">{entity.totalOperaciones}</td>
                      <td className="table-cell">{entity.tasaPromedio}%</td>
                      <td className="table-cell">
                        <span className={`inline-flex items-center gap-1 font-bold ${
                          entity.scoring >= 90 ? 'text-green-600' :
                          entity.scoring >= 75 ? 'text-primary-600' :
                          'text-yellow-600'
                        }`}>
                          <StarIcon className="w-4 h-4" />
                          {entity.scoring}
                        </span>
                      </td>
                      <td className="table-cell">
                        <Badge variant={
                          entity.estado === 'Activo' ? 'success' :
                          entity.estado === 'Inactivo' ? 'warning' : 'info'
                        }>
                          {entity.estado}
                        </Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
