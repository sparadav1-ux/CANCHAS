export interface Cancha {
  id: string;
  nombre: string;
  tipo: string;
  precio: number;
  disponible: boolean;
}

export interface Reserva {
  id: string;
  canchaId: string;
  clienteNombre: string;
  clienteEmail: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: 'confirmada' | 'pendiente' | 'cancelada';
  fechaCreacion: string;
}

export const canchas: Cancha[] = [
  {
    id: '1',
    nombre: 'Cancha Sintética #1',
    tipo: 'Fútbol 11',
    precio: 80000,
    disponible: true
  },
  {
    id: '2',
    nombre: 'Cancha Sintética #2',
    tipo: 'Fútbol 7',
    precio: 60000,
    disponible: true
  },
  {
    id: '3',
    nombre: 'Cancha Sintética #3',
    tipo: 'Fútbol 5',
    precio: 45000,
    disponible: true
  },
  {
    id: '4',
    nombre: 'Cancha Sintética #4',
    tipo: 'Fútbol 11',
    precio: 85000,
    disponible: true
  }
];

export const horariosDisponibles = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
];

// Función para obtener reservas del localStorage
export const getReservas = (): Reserva[] => {
  const reservas = localStorage.getItem('reservas');
  return reservas ? JSON.parse(reservas) : [];
};

// Función para guardar reservas en localStorage
export const saveReserva = (reserva: Reserva): void => {
  const reservas = getReservas();
  reservas.push(reserva);
  localStorage.setItem('reservas', JSON.stringify(reservas));
};

// Función para obtener reservas por cliente
export const getReservasByCliente = (email: string): Reserva[] => {
  return getReservas().filter(reserva => reserva.clienteEmail === email);
};