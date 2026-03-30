import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Plus, Calendar } from 'lucide-react';

import { DateStrip } from '../components/appointments/DateStrip';
import { AppointmentCard } from '../components/appointments/AppointmentCard';
import { AppointmentForm } from '../components/appointments/AppointmentForm';
import {
    getAppointmentsByDate,
    getAppointmentDatesInMonth,
    createAppointment,
    updateAppointment,
    deleteAppointment,
} from '../services/appointmentsService';

export default function AppointmentsPage() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [appointments, setAppointments] = useState<any[]>([]);
    const [datesWithEvents, setDatesWithEvents] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [formOpen, setFormOpen] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState<any | null>(null);

    const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
    const selectedDateLabel = format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR });

    useEffect(() => {
        loadAppointments();
    }, [selectedDate]);

    useEffect(() => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth() + 1;
        getAppointmentDatesInMonth(year, month).then(setDatesWithEvents);
    }, [selectedDate.getMonth()]);

    async function loadAppointments() {
        setLoading(true);
        try {
            const data = await getAppointmentsByDate(selectedDateStr);
            setAppointments(data);
        } catch (err) {
            console.error('Erro ao carregar agendamentos:', err);
        } finally {
            setLoading(false);
        }
    }

    async function handleSave(data: any) {
        if (editingAppointment) {
            await updateAppointment(editingAppointment.id, data);
        } else {
            await createAppointment(data);
        }
        await loadAppointments();
        setEditingAppointment(null);
    }

    async function handleDelete(id: string) {
        const ok = window.confirm('Tem certeza que deseja excluir este agendamento?');
        if (!ok) return;
        await deleteAppointment(id);
        await loadAppointments();
    }

    async function handleStatusChange(id: string, status: string) {
        await updateAppointment(id, { status });
        await loadAppointments();
    }

    function handleEdit(appointment: any) {
        setEditingAppointment(appointment);
        setFormOpen(true);
    }

    function handleOpenNew() {
        setEditingAppointment(null);
        setFormOpen(true);
    }

    return (
        <div className="flex flex-col h-full bg-gray-900">
            <div className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
                <div className="px-4 pt-4 pb-2">
                    <h1 className="text-white text-xl font-bold flex items-center gap-2">
                        <Calendar size={20} className="text-cyan-500" />
                        Agenda
                    </h1>
                </div>
                <DateStrip
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    datesWithEvents={datesWithEvents}
                />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4" style={{ paddingBottom: '100px' }}>
                <p className="text-gray-400 text-sm capitalize mb-4">{selectedDateLabel}</p>

                {loading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-32 bg-gray-800 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4">
                            <Calendar size={28} className="text-gray-600" />
                        </div>
                        <p className="text-gray-400 font-medium">Nenhum agendamento neste dia</p>
                        <p className="text-gray-600 text-sm mt-1">Toque em + para criar um</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {appointments.map((appointment) => (
                            <AppointmentCard
                                key={appointment.id}
                                appointment={appointment}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onStatusChange={handleStatusChange}

                            />
                        ))}
                    </div>
                )}
            </div>

            <button
                onClick={handleOpenNew}
                className="fixed right-4 w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg z-30"
                style={{ bottom: 'calc(80px + env(safe-area-inset-bottom))' }}
            >
                <Plus size={24} className="text-white" />
            </button>

            <AppointmentForm
                isOpen={formOpen}
                onClose={() => { setFormOpen(false); setEditingAppointment(null); }}
                onSave={handleSave}
                editingAppointment={editingAppointment}
                defaultDate={selectedDateStr}
            />
        </div>
    );
}