import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Shield, Calendar, Clock } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ⚽ Sistema de Reservas
              </h1>
              <h2 className="text-3xl font-semibold text-gray-800">
                Canchas Sintéticas
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Reserva tu cancha favorita de forma fácil y rápida. Gestiona tus reservas desde cualquier dispositivo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/login')}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
              >
                <Users className="mr-2 h-5 w-5" />
                Acceder al Sistema
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            ¿Cómo funciona?
          </h3>
          <p className="text-gray-600 text-lg">
            Nuestro sistema está diseñado para dos tipos de usuarios
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Cliente Card */}
          <Card className="border-2 border-green-200 hover:border-green-300 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-700">Para Clientes</CardTitle>
              <CardDescription className="text-lg">
                Reserva tu cancha de forma sencilla
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-green-600" />
                <span>Selecciona fecha y horario</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Elige tu cancha favorita</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-600" />
                <span>Confirma tu reserva al instante</span>
              </div>
              <Button 
                className="w-full mt-6 bg-green-600 hover:bg-green-700"
                onClick={() => navigate('/login')}
              >
                Hacer Reserva
              </Button>
            </CardContent>
          </Card>

          {/* Admin Card */}
          <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-blue-700">Para Administradores</CardTitle>
              <CardDescription className="text-lg">
                Gestiona todas las reservas del complejo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-blue-600" />
                <span>Ve todas las reservas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>Filtra por fecha y cliente</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <span>Estadísticas e ingresos</span>
              </div>
              <Button 
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate('/login')}
              >
                Panel Admin
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Canchas Info */}
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Nuestras Canchas</CardTitle>
            <CardDescription className="text-lg">
              Canchas sintéticas de alta calidad para tu mejor experiencia
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <h4 className="font-semibold text-lg text-green-700">Fútbol 11</h4>
                <p className="text-gray-600">Cancha completa profesional</p>
                <p className="text-2xl font-bold text-green-600">$80.000 - $85.000</p>
              </div>
              <div className="text-center p-4">
                <h4 className="font-semibold text-lg text-blue-700">Fútbol 7</h4>
                <p className="text-gray-600">Perfecta para grupos medianos</p>
                <p className="text-2xl font-bold text-blue-600">$60.000</p>
              </div>
              <div className="text-center p-4">
                <h4 className="font-semibold text-lg text-indigo-700">Fútbol 5</h4>
                <p className="text-gray-600">Ideal para grupos pequeños</p>
                <p className="text-2xl font-bold text-indigo-600">$45.000</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-semibold">⚽ Sistema de Reservas - Canchas Sintéticas</p>
          <p className="text-gray-400 mt-2">Prototipo desarrollado con React + shadcn/ui</p>
        </div>
      </footer>
    </div>
  );
}