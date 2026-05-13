// ============================================================
// TYPES — Cooperativa de Taxis
// ============================================================
// Define las interfaces para las 4 entidades del dominio:
// Conductores (Drivers), Vehículos (Vehicles), Viajes (Trips), Ganancias (Earnings)
// ============================================================

// ========== CONDUCTOR (Driver) ==========
export interface Driver {
  id: string;
  name: string;
  phone: string;
  license: string;
  rating: number;
  imageUri?: string;
}

// ========== VEHÍCULO (Vehicle) ==========
export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  model: string;
  year: number;
  driverId: string;
  imageUri?: string;
}

// ========== VIAJE (Trip) ==========
export interface Trip {
  id: string;
  name: string;
  origin: string;
  destination: string;
  fare: number;
  driverId: string;
  vehicleId: string;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
}

// ========== GANANCIA (Earning) ==========
export interface Earning {
  id: string;
  name: string;
  amount: number;
  driverId: string;
  tripId: string;
  date: string;
  isPaid: boolean;
}

// ========== TIPO UNIÓN (para ItemCard) ==========
export type Item = Driver | Vehicle | Trip | Earning;