import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ReservationForm from '@/components/ReservationForm';
import ReservationCard from '@/components/ReservationCard';
import { getReservasByCliente, type Reserva } from '@/lib/mockData';
import { LogOut, Calendar, Plus } from 'lucide-react';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  useEffect(() => {
    if (!currentUser.email || currentUser.tipo !== 'cliente') {
      navigate('/login');
      return;
    }
    loadReservas();
  }, []);

  const loadReservas = () => {
    const userReservas = getReservasByCliente(currentUser.email);
    setReservas(userReservas);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const reservasProximas = reservas.filter(r => 
    new Date(r.fecha) >= new Date() && r.estado === 'confirmada'
  );

  const reservasPasadas = reservas.filter(r => 
    new Date(r.fecha) < new Date() || r.estado !== 'confirmada'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-green-700">⚽ Panel Cliente</h1>
              <p className="text-gray-600">Bienvenido, {currentUser.nombre}</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut size={16} />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="nueva-reserva" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="nueva-reserva" className="flex items-center gap-2">
              <Plus size={16} />
              Nueva Reserva
            </TabsTrigger>
            <TabsTrigger value="proximas" className="flex items-center gap-2">
              <Calendar size={16} />
              Próximas ({reservasProximas.length})
            </TabsTrigger>
            <TabsTrigger value="historial">
              Historial ({reservasPasadas.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nueva-reserva">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ReservationForm onReservaCreada={loadReservas} />
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">Información</CardTitle>
                  <CardDescription>Detalles importantes sobre las reservas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800">Horarios Disponibles</h4>
                    <p className="text-sm text-blue-700">De 8:00 AM a 9:00 PM todos los días</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">Política de Cancelación</h4>
                    <p className="text-sm text-green-700">Puedes cancelar hasta 2 horas antes del horario reservado</p>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800">Métodos de Pago</h4>
                    <p className="text-sm text-yellow-700">Efectivo, transferencia o tarjeta en el lugar</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="proximas">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Reservas Próximas</h2>
              {reservasProximas.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No tienes reservas próximas</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reservasProximas.map((reserva) => (
                    <ReservationCard key={reserva.id} reserva={reserva} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="historial">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Historial de Reservas</h2>
              {reservasPasadas.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No tienes reservas en el historial</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reservasPasadas.map((reserva) => (
                    <ReservationCard key={reserva.id} reserva={reserva} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}