export type AppointmentType = 'visit' | 'install' | 'maintenance' | 'measurement' | 'other';
export type AppointmentStatus = 'pending' | 'confirmed' | 'in_progress' | 'done' | 'cancelled';

export interface Appointment {
  id: string;
  tenant_id: string;
  client_id: string;
  quote_id?: string;
  title: string;
  type: AppointmentType;
  status: AppointmentStatus;
  scheduled_at: string;
  duration_minutes: number;
  technician_id?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  notes?: string;
  priority_color?: string;
  created_at: string;
  // Joins opcionais (quando buscarmos com dados do cliente)
  clients?: {
    name: string;
    phone?: string;
  };
}

export interface AppointmentInsert {
  client_id: string;
  title: string;
  type: AppointmentType;
  status?: AppointmentStatus;
  scheduled_at: string;
  duration_minutes?: number;
  notes?: string;
  address?: Appointment['address'];
}