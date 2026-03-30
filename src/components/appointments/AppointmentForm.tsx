import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../../supabase';

interface Appointment {
  id: string;
  client_id: string;
  title: string;
  type: string;
  status: string;
  scheduled_at: string;
  duration_minutes: number;
  notes?: string;
}

interface AppointmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  editingAppointment?: Appointment | null;
  defaultDate?: string;
}

const TYPE_OPTIONS = [
  { value: 'visit', label: 'Visita' },
  { value: 'install', label: 'Instalação' },
  { value: 'maintenance', label: 'Manutenção' },
  { value: 'measurement', label: 'Medição' },
  { value: 'other', label: 'Outro' },
];

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente' },
  { value: 'confirmed', label: 'Confirmado' },
  { value: 'in_progress', label: 'Em andamento' },
  { value: 'done', label: 'Concluído' },
  { value: 'cancelled', label: 'Cancelado' },
];

export function AppointmentForm({
  isOpen,
  onClose,
  onSave,
  editingAppointment,
  defaultDate,
}: AppointmentFormProps) {
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<{ id: string; nome: string }[]>([]);

  const [form, setForm] = useState({
    client_id: '',
    title: '',
    type: 'install',
    status: 'pending',
    scheduled_at: '',
    duration_minutes: 120,
    notes: '',
  });

  useEffect(() => {
    if (editingAppointment) {
      const dt = new Date(editingAppointment.scheduled_at);
      const localDate = dt.toISOString().slice(0, 16);
      setForm({
        client_id: editingAppointment.client_id,
        title: editingAppointment.title,
        type: editingAppointment.type,
        status: editingAppointment.status || 'pending',
        scheduled_at: localDate,
        duration_minutes: editingAppointment.duration_minutes,
        notes: editingAppointment.notes || '',
      });
    } else {
      setForm({
        client_id: '',
        title: '',
        type: 'install',
        status: 'pending',
        scheduled_at: defaultDate ? `${defaultDate}T09:00` : '',
        duration_minutes: 120,
        notes: '',
      });
    }
  }, [editingAppointment, defaultDate, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    supabase
      .from('clientes')
      .select('id, nome')
      .order('nome')
      .then(({ data }) => setClients(data || []));
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!form.client_id || !form.title || !form.scheduled_at) {
      alert('Preencha: cliente, título e data/hora.');
      return;
    }
    setLoading(true);
    try {
      await onSave({
        ...form,
        scheduled_at: new Date(form.scheduled_at).toISOString(),
      });
      onClose();
    } catch (err) {
      alert('Erro ao salvar. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 rounded-t-2xl max-h-[90vh] flex flex-col">
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-gray-600" />
        </div>

        <div className="flex items-center justify-between px-4 pb-3 border-b border-gray-800">
          <h2 className="text-white font-semibold text-lg">
            {editingAppointment ? 'Editar Agendamento' : 'Novo Agendamento'}
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400">
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-4 py-4 space-y-4">

          <div>
            <label className="block text-sm text-gray-400 mb-1">Cliente *</label>
            <select
              value={form.client_id}
              onChange={(e) => setForm({ ...form, client_id: e.target.value })}
              className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-base border border-gray-700 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Selecione um cliente</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Título *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex: Instalação de toldo retrátil"
              className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-base border border-gray-700 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Tipo</label>
            <div className="flex flex-wrap gap-2">
              {TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setForm({ ...form, type: opt.value })}
                  className={`
                    px-4 py-2 rounded-xl text-sm font-medium transition-colors
                    ${form.type === opt.value
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'}
                  `}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Status</label>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setForm({ ...form, status: opt.value })}
                  className={`
                    px-4 py-2 rounded-xl text-sm font-medium transition-colors
                    ${form.status === opt.value
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'}
                  `}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Data e Hora *</label>
            <input
              type="datetime-local"
              value={form.scheduled_at}
              onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
              className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-base border border-gray-700 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Duração estimada: {form.duration_minutes} minutos
            </label>
            <input
              type="range"
              min={30}
              max={480}
              step={30}
              value={form.duration_minutes}
              onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })}
              className="w-full accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>30 min</span>
              <span>4h</span>
              <span>8h</span>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Observações</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Informações adicionais..."
              rows={3}
              className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-base border border-gray-700 focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>
        </div>

        <div className="px-4 py-4 border-t border-gray-800"
          style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 bg-cyan-500 text-white font-semibold text-base rounded-xl disabled:opacity-50"
          >
            {loading ? 'Salvando...' : editingAppointment ? 'Salvar alterações' : 'Criar agendamento'}
          </button>
        </div>
      </div>
    </>
  );
}