import { format } from 'date-fns';
import { Clock, User, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface Appointment {
  id: string;
  title: string;
  type: string;
  status: string;
  scheduled_at: string;
  duration_minutes: number;
  notes?: string;
  clientes?: {
    nome: string;
    telefone?: string;
  };
}

const TYPE_LABELS: Record<string, string> = {
  visit: 'Visita',
  install: 'Instalação',
  maintenance: 'Manutenção',
  measurement: 'Medição',
  other: 'Outro',
};

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500',
  confirmed: 'bg-cyan-500',
  in_progress: 'bg-purple-500',
  done: 'bg-green-500',
  cancelled: 'bg-red-500',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendente',
  confirmed: 'Confirmado',
  in_progress: 'Em andamento',
  done: 'Concluído',
  cancelled: 'Cancelado',
};

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente' },
  { value: 'confirmed', label: 'Confirmado' },
  { value: 'in_progress', label: 'Em andamento' },
  { value: 'done', label: 'Concluído' },
  { value: 'cancelled', label: 'Cancelado' },
];

interface AppointmentCardProps {
  appointment: Appointment;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: string) => void;
}

export function AppointmentCard({ appointment, onEdit, onDelete, onStatusChange }: AppointmentCardProps) {
  const scheduledTime = format(new Date(appointment.scheduled_at), 'HH:mm');
  const clientName = appointment.clientes?.nome || 'Cliente não informado';
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
      <div className={`h-1 w-full ${STATUS_COLORS[appointment.status]}`} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1">
            <h3 className="text-white font-semibold text-base leading-tight">
              {appointment.title}
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <User size={13} className="text-gray-400" />
              <span className="text-gray-400 text-sm">{clientName}</span>
            </div>
          </div>

          {/* Badge de status clicável */}
          <div className="relative">
            <button
              onClick={() => setShowStatusMenu(!showStatusMenu)}
              className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full text-white flex-shrink-0 ${STATUS_COLORS[appointment.status]}`}
            >
              {STATUS_LABELS[appointment.status]}
              <ChevronDown size={11} />
            </button>

            {/* Menu dropdown de status */}
            {showStatusMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowStatusMenu(false)}
                />
                <div className="absolute right-0 top-8 z-20 bg-gray-700 rounded-xl overflow-hidden shadow-xl min-w-[160px]">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        onStatusChange(appointment.id, opt.value);
                        setShowStatusMenu(false);
                      }}
                      className={`
                        w-full text-left px-4 py-3 text-sm font-medium transition-colors
                        ${appointment.status === opt.value
                          ? 'bg-gray-600 text-white'
                          : 'text-gray-300 hover:bg-gray-600'}
                      `}
                    >
                      <span className={`inline-block w-2 h-2 rounded-full mr-2 ${STATUS_COLORS[opt.value]}`} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Clock size={13} />
            <span>{scheduledTime} · {appointment.duration_minutes} min</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-gray-500">Tipo:</span>
            <span>{TYPE_LABELS[appointment.type]}</span>
          </div>
        </div>

        {appointment.notes && (
          <p className="text-gray-500 text-sm mt-2 line-clamp-2">{appointment.notes}</p>
        )}

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onEdit(appointment)}
            className="flex-1 py-2 rounded-lg bg-gray-700 text-white text-sm font-medium"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(appointment.id)}
            className="px-4 py-2 rounded-lg bg-red-900/30 text-red-400 text-sm font-medium"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}