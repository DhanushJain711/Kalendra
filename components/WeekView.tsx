import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventPress?: (event: CalendarEvent) => void;
  onDatePress?: (date: Date) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  events,
  onEventPress,
  onDatePress,
}) => {
  const getWeekDates = (date: Date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(date.getDate() - day);

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const weekDate = new Date(startOfWeek);
      weekDate.setDate(startOfWeek.getDate() + i);
      weekDates.push(weekDate);
    }

    return weekDates;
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

  const getEventPosition = (event: CalendarEvent) => {
    const startTime = new Date(event.startTime);
    const hours = startTime.getHours();
    const minutes = startTime.getMinutes();
    const top = (hours * 60 + minutes) * (60 / 60); // 60px per hour

    const endTime = new Date(event.endTime);
    const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60); // minutes
    const height = Math.max(duration * (60 / 60), 30); // minimum 30px height

    return { top, height };
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 0; hour < 24; hour++) {
      const time = hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;
      slots.push(
        <View key={hour} className="flex-row border-b border-gray-100">
          <View className="w-16 py-4">
            <Text className="text-xs text-gray-500 text-right pr-2">{time}</Text>
          </View>
          <View className="flex-1 h-16" />
        </View>
      );
    }
    return slots;
  };

  const weekDates = getWeekDates(currentDate);
  const today = new Date();

  const renderWeekHeader = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <View className="flex-row border-b border-gray-200 bg-gray-50">
        <View className="w-16" />
        {weekDates.map((date, index) => {
          const isToday =
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onDatePress?.(date)}
              className="flex-1 py-3 items-center"
            >
              <Text className="text-xs text-gray-600 font-medium">
                {days[index]}
              </Text>
              <Text
                className={`text-lg font-semibold mt-1 ${
                  isToday
                    ? 'bg-blue-600 text-white rounded-full w-8 h-8 text-center leading-8'
                    : 'text-gray-900'
                }`}
              >
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  const renderWeekEvents = () => {
    return (
      <View className="flex-row relative">
        <View className="w-16" />
        {weekDates.map((date, dayIndex) => {
          const dayEvents = getEventsForDate(date);

          return (
            <View key={dayIndex} className="flex-1 relative">
              {dayEvents.map((event) => {
                const { top, height } = getEventPosition(event);

                return (
                  <TouchableOpacity
                    key={event.id}
                    onPress={() => onEventPress?.(event)}
                    className={`absolute left-1 right-1 px-2 py-1 rounded ${
                      event.color ? `bg-${event.color}-100` : 'bg-blue-100'
                    }`}
                    style={{ top, height }}
                  >
                    <Text
                      className={`text-xs font-medium ${
                        event.color ? `text-${event.color}-800` : 'text-blue-800'
                      }`}
                      numberOfLines={2}
                    >
                      {event.title}
                    </Text>
                    <Text className="text-xs text-gray-600">
                      {new Date(event.startTime).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <View className="flex-1">
      {renderWeekHeader()}
      <ScrollView className="flex-1">
        <View className="relative">
          {generateTimeSlots()}
          {renderWeekEvents()}
        </View>
      </ScrollView>
    </View>
  );
};