import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarHeader } from '@/components/CalendarHeader';
import { MonthlyView } from '@/components/MonthlyView';
import { WeeklyView } from '@/components/WeeklyView';
import { DailyView } from '@/components/DailyView';
import { AddEventModal } from '@/components/AddEventModal';
import { ViewEventModal } from '@/components/ViewEventModal';
import { CalendarEvent, ViewMode } from '@/types/event';

export default function HomeScreen() {
  const [currentView, setCurrentView] = useState<ViewMode>('monthly');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showViewEventModal, setShowViewEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();

  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: '1',
      title: 'Team Meeting',
      description: 'Weekly team sync',
      start: new Date(currentYear, currentMonth, 12, 10, 0),
      end: new Date(currentYear, currentMonth, 12, 11, 0),
      color: '#7C67C5'
    },
    {
      id: '2',
      title: 'Project Review',
      description: 'Review Q3 project progress',
      start: new Date(currentYear, currentMonth, 12, 14, 0),
      end: new Date(currentYear, currentMonth, 12, 15, 30),
      color: '#6149BA'
    },
    {
      id: '3',
      title: 'Design Workshop',
      description: 'UI/UX workshop for new features',
      start: new Date(currentYear, currentMonth, 14, 9, 0),
      end: new Date(currentYear, currentMonth, 14, 12, 0),
      color: '#4E3A98'
    }
  ]);

  const handleAddEvent = (event: CalendarEvent) => {
    setEvents([...events, {
      ...event,
      id: Date.now().toString()
    }]);
    setShowAddEventModal(false);
  };

  const handleUpdateEvent = (updatedEvent: CalendarEvent) => {
    setEvents(events.map(event => event.id === updatedEvent.id ? updatedEvent : event));
    setShowViewEventModal(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(event => event.id !== eventId));
    setShowViewEventModal(false);
    setSelectedEvent(null);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setShowViewEventModal(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#121212]" edges={['top']}>
      <CalendarHeader
        currentView={currentView}
        onViewChange={setCurrentView}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onAddEvent={() => setShowAddEventModal(true)}
      />

      <View className="flex-1">
        {currentView === 'monthly' && (
          <MonthlyView
            selectedDate={selectedDate}
            events={events}
            onEventClick={handleEventClick}
            onDateClick={(date) => {
              setSelectedDate(date);
              setCurrentView('daily');
            }}
          />
        )}

        {currentView === 'weekly' && (
          <WeeklyView
            selectedDate={selectedDate}
            events={events}
            onEventClick={handleEventClick}
          />
        )}

        {currentView === 'daily' && (
          <DailyView
            selectedDate={selectedDate}
            events={events}
            onEventClick={handleEventClick}
          />
        )}
      </View>

      <AddEventModal
        visible={showAddEventModal}
        onClose={() => setShowAddEventModal(false)}
        onSave={handleAddEvent}
        initialDate={selectedDate}
      />

      {showViewEventModal && selectedEvent && (
        <ViewEventModal
          visible={showViewEventModal}
          event={selectedEvent}
          onClose={() => {
            setShowViewEventModal(false);
            setSelectedEvent(null);
          }}
          onUpdate={handleUpdateEvent}
          onDelete={handleDeleteEvent}
        />
      )}
    </SafeAreaView>
  );
}
