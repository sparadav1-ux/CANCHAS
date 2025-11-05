import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const [clienteForm, setClienteForm] = useState({ nombre: '', email: '' });
  const [adminForm, setAdminForm] = useState({ usuario: '', password: '' });

  const handleClienteLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (clienteForm.nombre && clienteForm.email) {
      localStorage.setItem('currentUser', JSON.stringify({
        tipo: 'cliente',
        nombre: clienteForm.nombre,
        email: clienteForm.email
      }));
      toast.success('¡Bienvenido! Acceso como cliente exitoso');
      navigate('/cliente-dashboard');
    } else {
      toast.error('Por favor completa todos los campos');
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Login simple para admin (usuario: admin, password: admin123)
    if (adminForm.usuario === 'admin' && adminForm.password === 'admin123') {
      localStorage.setItem('currentUser', JSON.stringify({
        tipo: 'admin',
        nombre: 'Administrador',
        email: 'admin@canchas.com'
      }));
      toast.success('¡Bienvenido Administrador!');
      navigate('/admin-dashboard');
    } else {
      toast.error('Credenciales incorrectas. Usa: admin / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-green-700">⚽ Reserva tu Cancha</CardTitle>
          <CardDescription>Accede como cliente o administrador</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="cliente" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="cliente">Cliente</TabsTrigger>
              <TabsTrigger value="admin">Administrador</TabsTrigger>
            </TabsList>
            
            <TabsContent value="cliente">
              <form onSubmit={handleClienteLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre completo</Label>
                  <Input
                    id="nombre"
                    type="text"
                    placeholder="Tu nombre completo"
                    value={clienteForm.nombre}
                    onChange={(e) => setClienteForm({...clienteForm, nombre: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={clienteForm.email}
                    onChange={(e) => setClienteForm({...clienteForm, email: e.target.value})}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                  Acceder como Cliente
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="admin">
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="usuario">Usuario</Label>
                  <Input
                    id="usuario"
                    type="text"
                    placeholder="admin"
                    value={adminForm.usuario}
                    onChange={(e) => setAdminForm({...adminForm, usuario: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="admin123"
                    value={adminForm.password}
                    onChange={(e) => setAdminForm({...adminForm, password: e.target.value})}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Acceder como Admin
                </Button>
                <p className="text-xs text-gray-500 text-center">
                  Demo: usuario: admin, contraseña: admin123
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}