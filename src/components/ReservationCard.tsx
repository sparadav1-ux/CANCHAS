import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type Reserva } from '@/lib/mockData';
import { canchas } from '@/lib/mockData';

interface ReservationCardProps {
  reserva: Reserva;
  showClientInfo?: boolean;
}

export default function ReservationCard({ reserva, showClientInfo = false }: ReservationCardProps) {
  const cancha = canchas.find(c => c.id === reserva.canchaId);
  
  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'confirmada':
        return <Badge className="bg-green-100 text-green-800">Confirmada</Badge>;
      case 'pendiente':
        return <Badge className="bg-yellow-100 text-yellow-800">Pendiente</Badge>;
      case 'cancelada':
        return <Badge className="bg-red-100 text-red-800">Cancelada</Badge>;
      default:
        return <Badge>{estado}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{cancha?.nombre}</CardTitle>
          {getEstadoBadge(reserva.estado)}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {showClientInfo && (
          <div>
            <p className="text-sm font-medium">Cliente: {reserva.clienteNombre}</p>
            <p className="text-xs text-gray-500">{reserva.clienteEmail}</p>
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Fecha:</p>
            <p>{new Date(reserva.fecha).toLocaleDateString('es-ES')}</p>
          </div>
          <div>
            <p className="font-medium">Horario:</p>
            <p>{reserva.horaInicio} - {reserva.horaFin}</p>
          </div>
        </div>
        
        <div className="text-sm">
          <p className="font-medium">Tipo de cancha:</p>
          <p>{cancha?.tipo}</p>
        </div>
        
        <div className="text-sm">
          <p className="font-medium">Precio:</p>
          <p className="text-green-600 font-semibold">${cancha?.precio.toLocaleString()} COP</p>
        </div>
        
        <div className="text-xs text-gray-500 pt-2 border-t">
          Reserva creada: {new Date(reserva.fechaCreacion).toLocaleDateString('es-ES')}
        </div>
      </CardContent>
    </Card>
  );
}