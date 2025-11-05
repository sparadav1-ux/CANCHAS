import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import ReservationCard from '@/components/ReservationCard';
import { getReservas, canchas, type Reserva } from '@/lib/mockData';
import { LogOut, Users, Calendar, Search, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [filtroFecha, setFiltroFecha] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  useEffect(() => {
    if (!currentUser.email || currentUser.tipo !== 'admin') {
      navigate('/login');
      return;
    }
    loadReservas();
  }, []);

  const loadReservas = () => {
    const todasReservas = getReservas();
    setReservas(todasReservas);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  // Filtrar reservas
  const reservasFiltradas = reservas.filter(reserva => {
    const coincideFecha = !filtroFecha || reserva.fecha === filtroFecha;
    const coincideBusqueda = !busqueda || 
      reserva.clienteNombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      reserva.clienteEmail.toLowerCase().includes(busqueda.toLowerCase());
    
    return coincideFecha && coincideBusqueda;
  });

  const reservasHoy = reservas.filter(r => r.fecha === new Date().toISOString().split('T')[0]);
  const reservasProximas = reservas.filter(r => new Date(r.fecha) >= new Date());
  
  // Estadísticas
  const totalReservas = reservas.length;
  const reservasConfirmadas = reservas.filter(r => r.estado === 'confirmada').length;
  const ingresosTotales = reservas
    .filter(r => r.estado === 'confirmada')
    .reduce((total, reserva) => {
      const cancha = canchas.find(c => c.id === reserva.canchaId);
      return total + (cancha?.precio || 0);
    }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-700">🏟️ Panel Administrador</h1>
              <p className="text-gray-600">Gestión de reservas de canchas</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut size={16} />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Reservas</p>
                  <p className="text-2xl font-bold text-blue-600">{totalReservas}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Confirmadas</p>
                  <p className="text-2xl font-bold text-green-600">{reservasConfirmadas}</p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Hoy</p>
                  <p className="text-2xl font-bold text-orange-600">{reservasHoy.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Ingresos</p>
                  <p className="text-2xl font-bold text-purple-600">${ingresosTotales.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="todas" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="todas">
              Todas ({reservas.length})
            </TabsTrigger>
            <TabsTrigger value="hoy">
              Hoy ({reservasHoy.length})
            </TabsTrigger>
            <TabsTrigger value="proximas">
              Próximas ({reservasProximas.length})
            </TabsTrigger>
            <TabsTrigger value="estadisticas">
              Estadísticas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todas" className="space-y-4">
            {/* Filtros */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filtros de Búsqueda</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Buscar por cliente</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Nombre o email del cliente..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Filtrar por fecha</label>
                    <Input
                      type="date"
                      value={filtroFecha}
                      onChange={(e) => setFiltroFecha(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lista de reservas */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                Todas las Reservas ({reservasFiltradas.length})
              </h2>
              {reservasFiltradas.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No se encontraron reservas</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reservasFiltradas.map((reserva) => (
                    <ReservationCard key={reserva.id} reserva={reserva} showClientInfo={true} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="hoy">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Reservas de Hoy</h2>
              {reservasHoy.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No hay reservas para hoy</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reservasHoy.map((reserva) => (
                    <ReservationCard key={reserva.id} reserva={reserva} showClientInfo={true} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="proximas">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Próximas Reservas</h2>
              {reservasProximas.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No hay reservas próximas</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reservasProximas.map((reserva) => (
                    <ReservationCard key={reserva.id} reserva={reserva} showClientInfo={true} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="estadisticas">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Canchas más Reservadas</CardTitle>
                  <CardDescription>Ranking por número de reservas</CardDescription>
                </CardHeader>
                <CardContent>
                  {canchas.map((cancha) => {
                    const reservasCancha = reservas.filter(r => r.canchaId === cancha.id).length;
                    return (
                      <div key={cancha.id} className="flex justify-between items-center py-2">
                        <span className="text-sm">{cancha.nombre}</span>
                        <span className="font-semibold">{reservasCancha}</span>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ingresos por Cancha</CardTitle>
                  <CardDescription>Total generado por cada cancha</CardDescription>
                </CardHeader>
                <CardContent>
                  {canchas.map((cancha) => {
                    const ingresos = reservas
                      .filter(r => r.canchaId === cancha.id && r.estado === 'confirmada')
                      .length * cancha.precio;
                    return (
                      <div key={cancha.id} className="flex justify-between items-center py-2">
                        <span className="text-sm">{cancha.nombre}</span>
                        <span className="font-semibold">${ingresos.toLocaleString()}</span>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}