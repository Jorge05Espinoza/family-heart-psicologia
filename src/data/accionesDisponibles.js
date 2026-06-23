// data/accionesDisponibles.js
//
// Catálogo de acciones dinámicas que YA EXISTEN programadas en el backend
// (en el switch de ChatbotService.cs). El administrador solo elige de
// esta lista — nunca escribe el nombre de la acción a mano.
//
// Cuando agregues una acción nueva en el backend, agrégala aquí también
// para que aparezca disponible en el panel.

export const ACCIONES_DISPONIBLES = [
  {
    valor: "pagos.historial",
    label: "Historial de pagos",
    descripcion: "Últimos pagos realizados por el alumno",
    requiereIdentidad: true,
  },
  {
    valor: "pagos.pendientes",
    label: "Pagos pendientes",
    descripcion: "Saldos pendientes con fecha de vencimiento",
    requiereIdentidad: true,
  },
  {
    valor: "pagos.recibo",
    label: "Último recibo",
    descripcion: "Folio y detalle del pago más reciente",
    requiereIdentidad: true,
  },
  {
    valor: "alertas.activas",
    label: "Alertas activas",
    descripcion: "Avisos generales vigentes de la escuela",
    requiereIdentidad: false,
  },
  {
    valor: "alertas.eventos",
    label: "Próximos eventos",
    descripcion: "Calendario de eventos próximos",
    requiereIdentidad: false,
  },
];