import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface DayViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventPress?: (event: CalendarEvent) => void;
  onDatePress?: (date: Date) => void;
}

export const DayView: React.FC<DayViewProps> = ({
  currentDate,
  events,
  onEventPress,
  onDatePress,
}) => {
  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    }).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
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
        <TouchableOpacity
          key={hour}
          onPress={() => {
            const newDate = new Date(currentDate);
            newDate.setHours(hour, 0, 0, 0);
            onDatePress?.(newDate);
          }}
          className="flex-row border-b border-gray-100"
        >
          <View className="w-16 py-4">
            <Text className="text-xs text-gray-500 text-right pr-2">{time}</Text>
          </View>
          <View className="flex-1 h-16" />
        </TouchableOpacity>
      );
    }
    return slots;
  };

  const renderDayHeader = () => {
    const today = new Date();
    const isToday =
      currentDate.getDate() === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear();

    return (
      <View className="border-b border-gray-200 bg-gray-50 py-4">
        <View className="items-center">
          <Text className="text-sm text-gray-600 font-medium">
            {currentDate.toLocaleDateString('en-US', { weekday: 'long' })}
          </Text>
          <Text
            className={`text-2xl font-semibold mt-1 ${
              isToday
                ? 'bg-blue-600 text-white rounded-full w-10 h-10 text-center leading-10'
                : 'text-gray-900'
            }`}
          >
            {currentDate.getDate()}
          </Text>
        </View>
      </View>
    );
  };

  const renderDayEvents = () => {
    const dayEvents = getEventsForDate(currentDate);

    return (
      <View className="flex-row relative">
        <View className="w-16" />
        <View className="flex-1 relative">
          {dayEvents.map((event) => {
            const { top, height } = getEventPosition(event);

            return (
              <TouchableOpacity
                key={event.id}
                onPress={() => onEventPress?.(event)}
                className={`absolute left-2 right-2 px-3 py-2 rounded-lg ${
                  event.color ? `bg-${event.color}-100` : 'bg-blue-100'
                } shadow-sm`}
                style={{ top, height }}
              >
                <Text
                  className={`text-sm font-semibold ${
                    event.color ? `text-${event.color}-800` : 'text-blue-800'
                  }`}
                  numberOfLines={1}
                >
                  {event.title}
                </Text>
                {event.description && (
                  <Text
                    className="text-xs text-gray-600 mt-1"
                    numberOfLines={2}
                  >
                    {event.description}
                  </Text>
                )}
                <Text className="text-xs text-gray-600 mt-1">
                  {new Date(event.startTime).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })} - {new Date(event.endTime).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1">
      {renderDayHeader()}
      <ScrollView className="flex-1">
        <View className="relative">
          {generateTimeSlots()}
          {renderDayEvents()}
        </View>
      </ScrollView>
    </View>
  );
};