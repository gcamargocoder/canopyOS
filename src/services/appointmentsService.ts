import { supabase } from '../supabase';

// Buscar agendamentos de uma data específica
export async function getAppointmentsByDate(date: string) {
  const startOfDay = `${date}T00:00:00`;
  const endOfDay = `${date}T23:59:59`;

  const { data, error } = await supabase
    .from('appointments')
    .select(`*, clientes (nome, telefone)`)
    .gte('scheduled_at', startOfDay)
    .lte('scheduled_at', endOfDay)
    .order('scheduled_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

// Buscar datas com eventos no mês (para marcar no seletor)
export async function getAppointmentDatesInMonth(year: number, month: number) {
  const start = `${year}-${String(month).padStart(2, '0')}-01`;
  const end = `${year}-${String(month + 1).padStart(2, '0')}-01`;

  const { data, error } = await supabase
    .from('appointments')
    .select('scheduled_at')
    .gte('scheduled_at', start)
    .lt('scheduled_at', end);

  if (error) throw error;

  const dates = (data || []).map((a: any) => a.scheduled_at.split('T')[0]);
  return [...new Set<string>(dates)];
}

// Criar novo agendamento
export async function createAppointment(data: any) {
  const { data: result, error } = await supabase
    .from('appointments')
    .insert(data)
    .select()
    .single();

  if (error) throw error;
  return result;
}

// Atualizar agendamento
export async function updateAppointment(id: string, data: any) {
  const { data: result, error } = await supabase
    .from('appointments')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return result;
}

// Deletar agendamento
export async function deleteAppointment(id: string) {
  const { error } = await supabase
    .from('appointments')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Buscar agendamentos de hoje (para o dashboard)
export async function getTodayAppointments() {
  const today = new Date().toISOString().split('T')[0];
  return getAppointmentsByDate(today);
}