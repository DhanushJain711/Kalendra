import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventPress?: (event: CalendarEvent) => void;
  onDatePress?: (date: Date) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  onEventPress,
  onDatePress,
}) => {
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const renderDaysOfWeek = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <View className="flex-row border-b border-gray-200">
        {days.map((day) => (
          <View key={day} className="flex-1 py-3">
            <Text className="text-center font-medium text-gray-600 text-sm">
              {day}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const today = new Date();

    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <View key={`empty-${i}`} className="flex-1 aspect-square" />
      );
    }

    // Days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dayEvents = getEventsForDate(date);
      const isToday =
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

      days.push(
        <TouchableOpacity
          key={day}
          onPress={() => onDatePress?.(date)}
          className="flex-1 aspect-square border-b border-r border-gray-100 p-1"
        >
          <View className="flex-1">
            <Text
              className={`text-center text-sm font-medium ${
                isToday
                  ? 'bg-blue-600 text-white rounded-full w-6 h-6 leading-6'
                  : 'text-gray-900'
              }`}
            >
              {day}
            </Text>

            <View className="flex-1 mt-1">
              {dayEvents.slice(0, 3).map((event, index) => (
                <TouchableOpacity
                  key={event.id}
                  onPress={() => onEventPress?.(event)}
                  className="mb-1"
                >
                  <View
                    className={`px-1 py-0.5 rounded text-xs ${
                      event.color ? `bg-${event.color}-100` : 'bg-blue-100'
                    }`}
                  >
                    <Text
                      className={`text-xs ${
                        event.color ? `text-${event.color}-800` : 'text-blue-800'
                      }`}
                      numberOfLines={1}
                    >
                      {event.title}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}

              {dayEvents.length > 3 && (
                <Text className="text-xs text-gray-500 text-center">
                  +{dayEvents.length - 3} more
                </Text>
              )}
            </View>
          </View>
        </TouchableOpacity>
      );
    }

    // Group days into weeks
    const weeks = [];
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(
        <View key={`week-${i}`} className="flex-row">
          {days.slice(i, i + 7)}
        </View>
      );
    }

    return weeks;
  };

  return (
    <View className="flex-1">
      {renderDaysOfWeek()}
      <View className="flex-1">
        {renderCalendarDays()}
      </View>
    </View>
  );
};