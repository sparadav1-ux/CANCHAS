import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { canchas, horariosDisponibles, saveReserva, type Reserva } from '@/lib/mockData';
import { toast } from 'sonner';

interface ReservationFormProps {
  onReservaCreada: () => void;
}

export default function ReservationForm({ onReservaCreada }: ReservationFormProps) {
  const [formData, setFormData] = useState({
    canchaId: '',
    fecha: '',
    horaInicio: '',
    horaFin: ''
  });

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.canchaId || !formData.fecha || !formData.horaInicio || !formData.horaFin) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    if (formData.horaInicio >= formData.horaFin) {
      toast.error('La hora de fin debe ser posterior a la hora de inicio');
      return;
    }

    const nuevaReserva: Reserva = {
      id: Date.now().toString(),
      canchaId: formData.canchaId,
      clienteNombre: currentUser.nombre,
      clienteEmail: currentUser.email,
      fecha: formData.fecha,
      horaInicio: formData.horaInicio,
      horaFin: formData.horaFin,
      estado: 'confirmada',
      fechaCreacion: new Date().toISOString()
    };

    saveReserva(nuevaReserva);
    toast.success('¡Reserva creada exitosamente!');
    
    // Limpiar formulario
    setFormData({
      canchaId: '',
      fecha: '',
      horaInicio: '',
      horaFin: ''
    });
    
    onReservaCreada();
  };

  const canchaSeleccionada = canchas.find(c => c.id === formData.canchaId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-green-700">Nueva Reserva</CardTitle>
        <CardDescription>Completa los datos para reservar tu cancha</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cancha">Seleccionar Cancha</Label>
            <Select value={formData.canchaId} onValueChange={(value) => setFormData({...formData, canchaId: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Elige una cancha" />
              </SelectTrigger>
              <SelectContent>
                {canchas.map((cancha) => (
                  <SelectItem key={cancha.id} value={cancha.id}>
                    {cancha.nombre} - {cancha.tipo} - ${cancha.precio.toLocaleString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fecha">Fecha</Label>
            <Input
              id="fecha"
              type="date"
              value={formData.fecha}
              onChange={(e) => setFormData({...formData, fecha: e.target.value})}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="horaInicio">Hora Inicio</Label>
              <Select value={formData.horaInicio} onValueChange={(value) => setFormData({...formData, horaInicio: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Hora inicio" />
                </SelectTrigger>
                <SelectContent>
                  {horariosDisponibles.map((hora) => (
                    <SelectItem key={hora} value={hora}>{hora}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="horaFin">Hora Fin</Label>
              <Select value={formData.horaFin} onValueChange={(value) => setFormData({...formData, horaFin: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Hora fin" />
                </SelectTrigger>
                <SelectContent>
                  {horariosDisponibles.map((hora) => (
                    <SelectItem key={hora} value={hora}>{hora}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {canchaSeleccionada && (
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-green-700">
                <strong>Precio:</strong> ${canchaSeleccionada.precio.toLocaleString()} COP
              </p>
            </div>
          )}

          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
            Confirmar Reserva
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}