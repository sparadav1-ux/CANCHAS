# Plan de Desarrollo - Sistema de Reservas de Canchas Sintéticas

## Archivos a crear/modificar:

1. **src/pages/Index.tsx** - Página principal con opciones de login
2. **src/pages/Login.tsx** - Página de login dual (cliente/admin)
3. **src/pages/ClientDashboard.tsx** - Dashboard para clientes (hacer reservas)
4. **src/pages/AdminDashboard.tsx** - Dashboard para administradores (ver reservas)
5. **src/components/ReservationForm.tsx** - Formulario para crear reservas
6. **src/components/ReservationCard.tsx** - Tarjeta para mostrar reservas
7. **src/lib/mockData.ts** - Datos simulados para canchas y reservas
8. **src/App.tsx** - Actualizar rutas

## Funcionalidades MVP:
- Login simple (sin autenticación real, solo simulado)
- Vista de canchas disponibles
- Formulario de reserva con fecha, hora, cancha
- Dashboard de cliente para ver sus reservas
- Dashboard de admin para ver todas las reservas
- Navegación entre vistas

## Tecnologías:
- React + TypeScript
- shadcn/ui components
- React Router para navegación
- LocalStorage para persistencia simple