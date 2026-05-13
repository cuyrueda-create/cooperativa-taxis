// ============================================================
// MOCK DATA — Cooperativa de Taxis
// ============================================================
// Datos de ejemplo para tu dominio asignado.
// Incluye: Conductores (drivers), Vehículos (vehicles), Viajes (trips), Ganancias (earnings)
// ============================================================

import { Driver, Vehicle, Trip, Earning } from '../types';

// ========== CONDUCTORES (Drivers) ==========
export const mockDrivers: Driver[] = [
  {
    id: 'd1',
    name: 'Carlos Mendoza',
    phone: '3001234567',
    license: 'LIC-001',
    rating: 4.8,
    imageUri: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    id: 'd2',
    name: 'Ana Rodríguez',
    phone: '3007654321',
    license: 'LIC-002',
    rating: 4.9,
    imageUri: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    id: 'd3',
    name: 'Luis Pérez',
    phone: '3009876543',
    license: 'LIC-003',
    rating: 4.7,
    imageUri: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
];

// ========== VEHÍCULOS (Vehicles) ==========
export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Corolla',
    plate: 'ABC-123',
    model: 'Corolla',
    year: 2022,
    driverId: 'd1',
    imageUri: 'https://placehold.co/600x400/1a2634/ffffff?text=Toyota+Corolla',
  },
  {
    id: 'v2',
    name: 'Nissan Versa',
    plate: 'DEF-456',
    model: 'Versa',
    year: 2023,
    driverId: 'd2',
    imageUri: 'https://placehold.co/600x400/1a2634/ffffff?text=Nissan+Versa',
  },
  {
    id: 'v3',
    name: 'Kia Rio',
    plate: 'GHI-789',
    model: 'Rio',
    year: 2021,
    driverId: 'd1',
    imageUri: 'https://placehold.co/600x400/1a2634/ffffff?text=Kia+Rio',
  },
];

// ========== VIAJES (Trips) ==========
export const mockTrips: Trip[] = [
  {
    id: 't1',
    name: 'Viaje al Centro',
    origin: 'Norte',
    destination: 'Centro',
    fare: 15000,
    driverId: 'd1',
    vehicleId: 'v1',
    status: 'completed',
    date: '2026-05-13',
  },
  {
    id: 't2',
    name: 'Viaje al Aeropuerto',
    origin: 'Sur',
    destination: 'Aeropuerto',
    fare: 35000,
    driverId: 'd2',
    vehicleId: 'v2',
    status: 'pending',
    date: '2026-05-13',
  },
  {
    id: 't3',
    name: 'Viaje a la Terminal',
    origin: 'Este',
    destination: 'Terminal',
    fare: 22000,
    driverId: 'd3',
    vehicleId: 'v3',
    status: 'completed',
    date: '2026-05-12',
  },
];

// ========== GANANCIAS (Earnings) ==========
export const mockEarnings: Earning[] = [
  {
    id: 'e1',
    name: 'Ganancia viaje t1',
    amount: 15000,
    driverId: 'd1',
    tripId: 't1',
    date: '2026-05-13',
    isPaid: true,
  },
  {
    id: 'e2',
    name: 'Ganancia viaje t2',
    amount: 35000,
    driverId: 'd2',
    tripId: 't2',
    date: '2026-05-13',
    isPaid: false,
  },
  {
    id: 'e3',
    name: 'Ganancia viaje t3',
    amount: 22000,
    driverId: 'd3',
    tripId: 't3',
    date: '2026-05-12',
    isPaid: true,
  },
];

// ========== LISTA GENERAL (para compatibilidad con ItemCard) ==========
export const MOCK_ITEMS = [
  ...mockDrivers,
  ...mockVehicles,
  ...mockTrips,
  ...mockEarnings,
];