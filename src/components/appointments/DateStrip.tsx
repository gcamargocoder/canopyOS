import { useEffect, useRef } from 'react';
import { format, addDays, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface DateStripProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  datesWithEvents?: string[]; // YYYY-MM-DD
}

export function DateStrip({ selectedDate, onSelectDate, datesWithEvents = [] }: DateStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Gera 30 dias a partir de hoje
  const today = new Date();
  const days = Array.from({ length: 30 }, (_, i) => addDays(today, i - 7));

  useEffect(() => {
    // Rola para o dia selecionado
    if (scrollRef.current) {
      const selectedEl = scrollRef.current.querySelector('[data-selected="true"]');
      selectedEl?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedDate]);

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {days.map((day) => {
        const isSelected = isSameDay(day, selectedDate);
        const isToday = isSameDay(day, today);
        const dateStr = format(day, 'yyyy-MM-dd');
        const hasEvent = datesWithEvents.includes(dateStr);

        return (
          <button
            key={dateStr}
            data-selected={isSelected}
            onClick={() => onSelectDate(day)}
            className={`
              flex flex-col items-center justify-center min-w-[52px] h-16 rounded-xl
              transition-all duration-200 flex-shrink-0
              ${isSelected
                ? 'bg-cyan-500 text-white'
                : isToday
                ? 'bg-gray-700 text-white'
                : 'bg-gray-800 text-gray-400'}
            `}
          >
            <span className="text-[11px] uppercase font-medium">
              {format(day, 'EEE', { locale: ptBR })}
            </span>
            <span className="text-lg font-bold leading-tight">
              {format(day, 'd')}
            </span>
            {hasEvent && (
              <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${isSelected ? 'bg-white' : 'bg-cyan-500'}`} />
            )}
          </button>
        );
      })}
    </div>
  );
}