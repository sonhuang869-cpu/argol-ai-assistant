'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import Badge from '@/components/ui/Badge';
import {
  OperationsIcon,
  DollarIcon,
  PercentIcon,
  EntitiesIcon,
  TrendUpIcon,
  AlertIcon,
  CheckIcon,
  ClockIcon,
} from '@/components/icons';
import { dashboardStats, recentActivities, operations, proactiveLeads } from '@/data/mockData';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Operaciones Activas',
      value: dashboardStats.operacionesActivas,
      icon: <OperationsIcon className="w-6 h-6" />,
      change: '+2 esta semana',
      changeType: 'positive',
      color: 'border-primary-500',
    },
    {
      title: 'Monto Total',
      value: `$${(dashboardStats.montoTotal / 1000000).toFixed(1)}M`,
      icon: <DollarIcon className="w-6 h-6" />,
      change: `+${dashboardStats.crecimiento}%`,
      changeType: 'positive',
      color: 'border-secondary-500',
    },
    {
      title: 'Win Rate',
      value: `${dashboardStats.winRate}%`,
      icon: <PercentIcon className="w-6 h-6" />,
      change: '+3.2% vs mes anterior',
      changeType: 'positive',
      color: 'border-green-500',
    },
    {
      title: 'Alertas Pendientes',
      value: dashboardStats.alertasPendientes,
      icon: <AlertIcon className="w-6 h-6" />,
      change: 'Requieren atención',
      changeType: 'warning',
      color: 'border-yellow-500',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
            <p className="text-slate-500">Resumen de operaciones e inteligencia comercial</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Última actualización:</span>
            <span className="text-sm font-medium text-slate-700">Hace 5 min</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                  {stat.icon}
                </div>
                <TrendUpIcon className={`w-5 h-5 ${
                  stat.changeType === 'positive' ? 'text-green-500' : 'text-yellow-500'
                }`} />
              </div>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.title}</p>
              <p className={`text-xs mt-2 ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-yellow-600'
              }`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Operations A CERRAR */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-800">Operaciones a Cerrar</h2>
              <Badge variant="warning">
                {operations.filter(o => o.estado === 'A CERRAR').length} pendientes
              </Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="table-header">ID</th>
                    <th className="table-header">Cliente</th>
                    <th className="table-header">Monto</th>
                    <th className="table-header">Tasa</th>
                    <th className="table-header">Vencimiento</th>
                    <th className="table-header">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {operations.filter(o => o.estado === 'A CERRAR' || o.estado === 'En Proceso').slice(0, 4).map((op) => (
                    <tr key={op.id} className="hover:bg-slate-50">
                      <td className="table-cell font-medium text-primary-600">{op.id}</td>
                      <td className="table-cell">
                        <div>
                          <p className="font-medium text-slate-800">{op.cliente}</p>
                          <p className="text-xs text-slate-500">{op.cuit}</p>
                        </div>
                      </td>
                      <td className="table-cell font-medium">
                        ${(op.monto / 1000000).toFixed(1)}M
                      </td>
                      <td className="table-cell">{op.tasa}%</td>
                      <td className="table-cell">{op.fechaVencimiento}</td>
                      <td className="table-cell">
                        <Badge variant={op.estado === 'A CERRAR' ? 'warning' : 'info'}>
                          {op.estado}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Proactive Leads */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-800">Leads Proactivos</h2>
              <Badge variant="primary">{proactiveLeads.length} alertas</Badge>
            </div>
            <div className="space-y-4">
              {proactiveLeads.map((lead) => (
                <div
                  key={lead.id}
                  className={`alert-card ${
                    lead.prioridad === 'Alta'
                      ? 'border-red-500'
                      : lead.prioridad === 'Media'
                      ? 'border-yellow-500'
                      : 'border-blue-500'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    lead.tipo === 'Estacionalidad'
                      ? 'bg-purple-100 text-purple-600'
                      : lead.tipo === 'Inactividad'
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-green-100 text-green-600'
                  }`}>
                    <ClockIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate">{lead.entityName}</p>
                    <p className="text-xs text-slate-500 line-clamp-2">{lead.mensaje}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={
                        lead.prioridad === 'Alta' ? 'error' :
                        lead.prioridad === 'Media' ? 'warning' : 'info'
                      }>
                        {lead.prioridad}
                      </Badge>
                      <span className="text-xs text-slate-400">{lead.tipo}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Actividad Reciente</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50">
                <div className={`p-2 rounded-lg ${
                  activity.icono === 'check' ? 'bg-green-100 text-green-600' :
                  activity.icono === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                  activity.icono === 'user' ? 'bg-blue-100 text-blue-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {activity.icono === 'check' && <CheckIcon className="w-5 h-5" />}
                  {activity.icono === 'warning' && <AlertIcon className="w-5 h-5" />}
                  {activity.icono === 'user' && <EntitiesIcon className="w-5 h-5" />}
                  {activity.icono === 'info' && <OperationsIcon className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700">{activity.mensaje}</p>
                  <p className="text-xs text-slate-400">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
