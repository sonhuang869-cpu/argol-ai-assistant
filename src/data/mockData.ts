// Operations Mock Data
export interface Operation {
  id: string;
  cliente: string;
  cuit: string;
  monto: number;
  tasa: number;
  plazo: number;
  comision: number;
  estado: 'A CERRAR' | 'En Proceso' | 'Concretada' | 'Rechazada' | 'Archivada';
  fechaCreacion: string;
  fechaVencimiento: string;
  rubro: string;
  comentarios: string;
}

export const operations: Operation[] = [
  {
    id: 'OP-001',
    cliente: 'Industrias Metalúrgicas SA',
    cuit: '30-71234567-9',
    monto: 5000000,
    tasa: 45.5,
    plazo: 90,
    comision: 2.5,
    estado: 'A CERRAR',
    fechaCreacion: '2026-03-01',
    fechaVencimiento: '2026-03-20',
    rubro: 'Metalurgia',
    comentarios: 'Cliente recurrente, suele operar en marzo y septiembre',
  },
  {
    id: 'OP-002',
    cliente: 'Agroinsumos del Sur',
    cuit: '30-65432198-7',
    monto: 3500000,
    tasa: 42.0,
    plazo: 60,
    comision: 2.0,
    estado: 'A CERRAR',
    fechaCreacion: '2026-03-05',
    fechaVencimiento: '2026-03-25',
    rubro: 'Agro',
    comentarios: 'Primera operación con este cliente',
  },
  {
    id: 'OP-003',
    cliente: 'Textiles Modernos SRL',
    cuit: '30-87654321-5',
    monto: 2800000,
    tasa: 48.0,
    plazo: 120,
    comision: 3.0,
    estado: 'En Proceso',
    fechaCreacion: '2026-03-10',
    fechaVencimiento: '2026-04-10',
    rubro: 'Textil',
    comentarios: 'Requiere documentación adicional',
  },
  {
    id: 'OP-004',
    cliente: 'Distribuidora Norte',
    cuit: '30-55667788-3',
    monto: 8000000,
    tasa: 44.0,
    plazo: 90,
    comision: 2.5,
    estado: 'Concretada',
    fechaCreacion: '2026-02-15',
    fechaVencimiento: '2026-03-15',
    rubro: 'Distribución',
    comentarios: 'Operación exitosa, cliente satisfecho',
  },
  {
    id: 'OP-005',
    cliente: 'Construcciones Modernas',
    cuit: '30-99887766-1',
    monto: 12000000,
    tasa: 46.5,
    plazo: 180,
    comision: 3.5,
    estado: 'Concretada',
    fechaCreacion: '2026-01-20',
    fechaVencimiento: '2026-02-20',
    rubro: 'Construcción',
    comentarios: 'Gran operación, excelente tasa lograda',
  },
];

// Entities/Clients Mock Data
export interface Entity {
  id: string;
  nombre: string;
  cuit: string;
  rubro: string;
  cuotaMensual: number;
  ultimaOperacion: string;
  totalOperaciones: number;
  tasaPromedio: number;
  estado: 'Activo' | 'Inactivo' | 'Nuevo';
  alertas: string[];
  scoring: number;
}

export const entities: Entity[] = [
  {
    id: 'ENT-001',
    nombre: 'Industrias Metalúrgicas SA',
    cuit: '30-71234567-9',
    rubro: 'Metalurgia',
    cuotaMensual: 5000000,
    ultimaOperacion: '2026-03-01',
    totalOperaciones: 12,
    tasaPromedio: 44.2,
    estado: 'Activo',
    alertas: [],
    scoring: 92,
  },
  {
    id: 'ENT-002',
    nombre: 'Agroinsumos del Sur',
    cuit: '30-65432198-7',
    rubro: 'Agro',
    cuotaMensual: 3000000,
    ultimaOperacion: '2026-03-05',
    totalOperaciones: 1,
    tasaPromedio: 42.0,
    estado: 'Nuevo',
    alertas: ['Primera operación'],
    scoring: 75,
  },
  {
    id: 'ENT-003',
    nombre: 'Comercial Patagónica',
    cuit: '30-44556677-2',
    rubro: 'Comercio',
    cuotaMensual: 4000000,
    ultimaOperacion: '2025-12-15',
    totalOperaciones: 8,
    tasaPromedio: 45.5,
    estado: 'Inactivo',
    alertas: ['Sin operaciones hace 93 días', 'Suele comprar en marzo'],
    scoring: 85,
  },
  {
    id: 'ENT-004',
    nombre: 'Distribuidora Norte',
    cuit: '30-55667788-3',
    rubro: 'Distribución',
    cuotaMensual: 8000000,
    ultimaOperacion: '2026-02-15',
    totalOperaciones: 15,
    tasaPromedio: 43.8,
    estado: 'Activo',
    alertas: [],
    scoring: 95,
  },
  {
    id: 'ENT-005',
    nombre: 'Tecnología Avanzada SRL',
    cuit: '30-11223344-6',
    rubro: 'Tecnología',
    cuotaMensual: 2500000,
    ultimaOperacion: '2025-11-20',
    totalOperaciones: 5,
    tasaPromedio: 46.0,
    estado: 'Inactivo',
    alertas: ['Sin operaciones hace 118 días'],
    scoring: 70,
  },
];

// Matching Results Mock Data
export interface MatchingResult {
  id: string;
  entityId: string;
  entityName: string;
  score: number;
  reasoning: string;
  factors: {
    factor: string;
    value: string;
    impact: 'positive' | 'negative' | 'neutral';
  }[];
  suggestedRate: number;
  suggestedTerm: number;
}

export const matchingResults: MatchingResult[] = [
  {
    id: 'M-001',
    entityId: 'ENT-001',
    entityName: 'Industrias Metalúrgicas SA',
    score: 92,
    reasoning: 'Cliente recurrente con excelente historial. CUIT vigente, sin rechazos previos. Patrón de estacionalidad detectado (marzo/septiembre).',
    factors: [
      { factor: 'Historial de pagos', value: '100% cumplimiento', impact: 'positive' },
      { factor: 'Recurrencia', value: '12 operaciones', impact: 'positive' },
      { factor: 'CUIT validado', value: 'Vigente hasta 2027', impact: 'positive' },
      { factor: 'Big4 Status', value: 'Aprobado', impact: 'positive' },
    ],
    suggestedRate: 43.5,
    suggestedTerm: 90,
  },
  {
    id: 'M-002',
    entityId: 'ENT-004',
    entityName: 'Distribuidora Norte',
    score: 95,
    reasoning: 'Mejor cliente del segmento Distribución. Máximo scoring, cuota mensual alta, operaciones frecuentes.',
    factors: [
      { factor: 'Historial de pagos', value: '100% cumplimiento', impact: 'positive' },
      { factor: 'Recurrencia', value: '15 operaciones', impact: 'positive' },
      { factor: 'Cuota mensual', value: '$8.000.000', impact: 'positive' },
      { factor: 'Tasa promedio', value: '43.8%', impact: 'neutral' },
    ],
    suggestedRate: 42.0,
    suggestedTerm: 90,
  },
];

// Proactive Leads Mock Data
export interface ProactiveLead {
  id: string;
  entityId: string;
  entityName: string;
  tipo: 'Inactividad' | 'Estacionalidad' | 'Oportunidad';
  mensaje: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
  diasInactivo?: number;
  patronDetectado?: string;
  accionSugerida: string;
  fechaDeteccion: string;
}

export const proactiveLeads: ProactiveLead[] = [
  {
    id: 'PL-001',
    entityId: 'ENT-003',
    entityName: 'Comercial Patagónica',
    tipo: 'Estacionalidad',
    mensaje: 'Cliente detectado con patrón estacional: "Suele comprar en marzo"',
    prioridad: 'Alta',
    diasInactivo: 93,
    patronDetectado: 'Compras en marzo (detectado en comentarios)',
    accionSugerida: 'Contactar para nueva operación - ventana de oportunidad',
    fechaDeteccion: '2026-03-15',
  },
  {
    id: 'PL-002',
    entityId: 'ENT-005',
    entityName: 'Tecnología Avanzada SRL',
    tipo: 'Inactividad',
    mensaje: 'Cliente sin operaciones hace más de 60 días',
    prioridad: 'Media',
    diasInactivo: 118,
    accionSugerida: 'Verificar estado del cliente y ofrecer nuevas condiciones',
    fechaDeteccion: '2026-03-10',
  },
  {
    id: 'PL-003',
    entityId: 'ENT-002',
    entityName: 'Agroinsumos del Sur',
    tipo: 'Oportunidad',
    mensaje: 'Nueva entidad con primera operación exitosa - potencial de crecimiento',
    prioridad: 'Media',
    accionSugerida: 'Establecer cuota mensual y seguimiento proactivo',
    fechaDeteccion: '2026-03-18',
  },
];

// Chat History Mock Data
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sqlQuery?: string;
  resultPreview?: string;
}

export const chatHistory: ChatMessage[] = [
  {
    id: 'CH-001',
    role: 'user',
    content: '¿Cuántas operaciones tenemos en estado "A CERRAR"?',
    timestamp: '2026-03-18 09:30',
  },
  {
    id: 'CH-002',
    role: 'assistant',
    content: 'Actualmente hay 2 operaciones en estado "A CERRAR" por un monto total de $8,500,000.',
    timestamp: '2026-03-18 09:30',
    sqlQuery: 'SELECT COUNT(*), SUM(monto) FROM operaciones WHERE estado = "A CERRAR"',
    resultPreview: 'Count: 2, Total: $8,500,000',
  },
  {
    id: 'CH-003',
    role: 'user',
    content: '¿Cuál es la tasa promedio de las operaciones concretadas este año?',
    timestamp: '2026-03-18 09:32',
  },
  {
    id: 'CH-004',
    role: 'assistant',
    content: 'La tasa promedio de operaciones concretadas en 2026 es del 45.25%.',
    timestamp: '2026-03-18 09:32',
    sqlQuery: 'SELECT AVG(tasa) FROM operaciones WHERE estado = "Concretada" AND YEAR(fecha) = 2026',
    resultPreview: 'Tasa promedio: 45.25%',
  },
];

// Dashboard Analytics
export interface DashboardStats {
  operacionesActivas: number;
  montoTotal: number;
  tasaPromedio: number;
  winRate: number;
  clientesActivos: number;
  alertasPendientes: number;
  operacionesMes: number;
  crecimiento: number;
}

export const dashboardStats: DashboardStats = {
  operacionesActivas: 3,
  montoTotal: 11300000,
  tasaPromedio: 45.2,
  winRate: 78.5,
  clientesActivos: 156,
  alertasPendientes: 5,
  operacionesMes: 12,
  crecimiento: 15.3,
};

// Recent Activities
export interface Activity {
  id: string;
  tipo: 'operacion' | 'alerta' | 'cliente' | 'sistema';
  mensaje: string;
  timestamp: string;
  icono: 'check' | 'warning' | 'info' | 'user';
}

export const recentActivities: Activity[] = [
  {
    id: 'ACT-001',
    tipo: 'operacion',
    mensaje: 'OP-004 marcada como Concretada',
    timestamp: 'Hace 2 horas',
    icono: 'check',
  },
  {
    id: 'ACT-002',
    tipo: 'alerta',
    mensaje: 'Detectado patrón estacional en Comercial Patagónica',
    timestamp: 'Hace 3 horas',
    icono: 'warning',
  },
  {
    id: 'ACT-003',
    tipo: 'cliente',
    mensaje: 'Nueva entidad registrada: Agroinsumos del Sur',
    timestamp: 'Hace 5 horas',
    icono: 'user',
  },
  {
    id: 'ACT-004',
    tipo: 'sistema',
    mensaje: 'Cache de IA actualizado automáticamente',
    timestamp: 'Hace 6 horas',
    icono: 'info',
  },
];

// API Endpoints Documentation
export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  description: string;
  parameters?: { name: string; type: string; required: boolean }[];
  response: string;
}

export const apiEndpoints: ApiEndpoint[] = [
  {
    method: 'GET',
    path: '/operations/active',
    description: 'Obtiene todas las operaciones activas (Estado: A CERRAR, En Proceso)',
    response: 'Array<Operation>',
  },
  {
    method: 'GET',
    path: '/matching/{id}',
    description: 'Obtiene resultados de matching para una entidad con campo reasoning',
    parameters: [{ name: 'id', type: 'string', required: true }],
    response: 'MatchingResult',
  },
  {
    method: 'GET',
    path: '/ai/proactive-leads',
    description: 'Obtiene leads proactivos (inactividad + estacionalidad)',
    response: 'Array<ProactiveLead>',
  },
  {
    method: 'POST',
    path: '/entities/{id}/quota',
    description: 'Establece cuota mensual para una entidad',
    parameters: [
      { name: 'id', type: 'string', required: true },
      { name: 'quota', type: 'number', required: true },
    ],
    response: 'Entity',
  },
  {
    method: 'POST',
    path: '/ai/query',
    description: 'Ejecuta consulta Text-to-SQL con memoria de sesión',
    parameters: [{ name: 'query', type: 'string', required: true }],
    response: '{ sql: string, result: any, explanation: string }',
  },
  {
    method: 'PATCH',
    path: '/operations/{id}/status',
    description: 'Actualiza estado de operación (archivado automático)',
    parameters: [
      { name: 'id', type: 'string', required: true },
      { name: 'status', type: 'string', required: true },
    ],
    response: 'Operation',
  },
];
