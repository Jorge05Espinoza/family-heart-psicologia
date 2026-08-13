export const DIA_SEMANA = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];

export const DIAS_ORDENADOS = [
  { key: "lunes", label: "Lunes" },
  { key: "martes", label: "Martes" },
  { key: "miercoles", label: "Miércoles" },
  { key: "jueves", label: "Jueves" },
  { key: "viernes", label: "Viernes" },
  { key: "sabado", label: "Sábado" },
  { key: "domingo", label: "Domingo" }
];

export function diaKeyDeFecha(fechaStr) {
  const fecha = new Date(fechaStr + "T00:00:00");
  return DIA_SEMANA[fecha.getDay()];
}

function horaAMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(min) {
  const hh = String(Math.floor(min / 60)).padStart(2, "0");
  const mm = String(min % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}
function seChocaConDescanso(inicioSlot, finSlot, descansos) {
  return descansos.some((d) => inicioSlot < d.fin && finSlot > d.inicio);
}

// Genera los horarios disponibles de un día específico, respetando descansos
export function generarSlotsDia(diaConfig, duracionMin) {
  if (!diaConfig || !diaConfig.activo) return [];

  const slots = [];
  let actual = horaAMinutos(diaConfig.horaInicio);
  const fin = horaAMinutos(diaConfig.horaFin);
  const descansos = (diaConfig.descansos || []).map((d) => ({
    inicio: horaAMinutos(d.inicio),
    fin: horaAMinutos(d.fin)
  }));

  while (actual + duracionMin <= fin) {
    if (!seChocaConDescanso(actual, actual + duracionMin, descansos)) {
      slots.push(minutosAHora(actual));
    }
    actual += duracionMin;
  }

  return slots;
}
    
export function diaConfigDefault() {
  return { activo: true, horaInicio: "09:00", horaFin: "18:00", modalidades: ["Presencial", "Online"], descansos: [] };
}

export function horarioDefault() {
  const dias = {};
  DIAS_ORDENADOS.forEach(({ key }) => {
    dias[key] = key === "sabado" || key === "domingo"
      ? { activo: false, horaInicio: "09:00", horaFin: "14:00", modalidades: ["Presencial", "Online"], descansos: [] }
      : diaConfigDefault();
  });
  return { duracionSesionMin: 60, dias };
}