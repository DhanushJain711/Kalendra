import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface MonthlyViewProps {
  selectedDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onDateClick: (date: Date) => void;
}

export const MonthlyView: React.FC<MonthlyViewProps> = ({
  selectedDate,
  events,
  onEventClick,
  onDateClick
}) => {
  // Get days in the selected month
  const getDaysInMonth = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Calculate days from previous month to fill the first week
    const daysFromPrevMonth = firstDay.getDay();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    // Calculate days from next month to fill the last week
    const daysFromNextMonth = 6 - lastDay.getDay();

    const days = [];

    // Add days from previous month
    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: isSameDay(date, new Date())
      });
    }

    // Add days from current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      days.push({
        date,
        isCurrentMonth: true,
        isToday: isSameDay(date, new Date())
      });
    }

    // Add days from next month
    for (let i = 1; i <= daysFromNextMonth; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: isSameDay(date, new Date())
      });
    }

    return days;
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(event.start, date));
  };

  const days = getDaysInMonth();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Group days into weeks
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <View className="h-full">
      {/* Day names header */}
      <View className="flex-row text-center py-2">
        {dayNames.map(day => (
          <View key={day} className="flex-1 items-center">
            <Text className="text-xs font-medium text-gray-400">{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <ScrollView className="flex-1">
        <View className="px-1">
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} className="flex-row" style={{ minHeight: 100 }}>
              {week.map((day, dayIndex) => {
                const dayEvents = getEventsForDate(day.date);
                return (
                  <TouchableOpacity
                    key={dayIndex}
                    onPress={() => onDateClick(day.date)}
                    className={`flex-1 rounded-lg p-1 h-full overflow-hidden ${
                      !day.isCurrentMonth
                        ? 'bg-[#1A1A1A]'
                        : day.isToday
                          ? 'bg-[#2C2C2C] border border-[#6149BA]'
                          : 'bg-[#1A1A1A]'
                    } active:bg-[#2C2C2C] m-0.5`}
                  >
                    <View className="flex justify-between items-center mb-1 flex-row">
                      <View
                        className={`text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full ${
                          day.isToday ? 'bg-[#6149BA]' : ''
                        }`}
                      >
                        <Text className={`text-xs font-medium ${
                          !day.isCurrentMonth
                            ? 'text-gray-600'
                            : day.isToday
                              ? 'text-white'
                              : 'text-white'
                        }`}>
                          {day.date.getDate()}
                        </Text>
                      </View>
                      {dayEvents.length > 2 && (
                        <Text className="text-xs text-[#9989D2]">
                          {dayEvents.length}
                        </Text>
                      )}
                    </View>

                    <View className="space-y-1">
                      {dayEvents.slice(0, 2).map(event => (
                        <TouchableOpacity
                          key={event.id}
                          onPress={(e) => {
                            e.stopPropagation();
                            onEventClick(event);
                          }}
                          className="p-1 rounded-md active:opacity-90"
                          style={{
                            backgroundColor: event.color || '#6149BA'
                          }}
                        >
                          <Text className="text-xs text-white" numberOfLines={1}>
                            {event.title}
                          </Text>
                        </TouchableOpacity>
                      ))}
                      {dayEvents.length > 2 && (
                        <View className="pl-1">
                          <Text className="text-xs text-[#9989D2]">
                            +{dayEvents.length - 2} more
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};