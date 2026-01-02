import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface DailyViewProps {
  selectedDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

const HOUR_HEIGHT = 60;
const TIME_LABEL_WIDTH = 50;

export const DailyView: React.FC<DailyViewProps> = ({
  selectedDate,
  events,
  onEventClick
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  };

  const getDayEvents = () => {
    return events.filter(event => isSameDay(event.start, selectedDate))
                 .sort((a, b) => a.start.getTime() - b.start.getTime());
  };

  const formatHour = (hour: number) => {
    if (hour === 0) return '12 AM';
    if (hour === 12) return '12 PM';
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  };

  const formatEventTime = (event: CalendarEvent) => {
    const formatTime = (date: Date) => {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'pm' : 'am';
      const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return minutes === 0 ? `${displayHours}${ampm}` : `${displayHours}:${minutes.toString().padStart(2, '0')}${ampm}`;
    };
    return `${formatTime(event.start)} - ${formatTime(event.end)}`;
  };

  const getEventPosition = (event: CalendarEvent) => {
    const startHours = event.start.getHours();
    const startMinutes = event.start.getMinutes();
    const top = (startHours + startMinutes / 60) * HOUR_HEIGHT;

    const endHours = event.end.getHours();
    const endMinutes = event.end.getMinutes();
    const durationHours = (endHours + endMinutes / 60) - (startHours + startMinutes / 60);
    const height = Math.max(durationHours * HOUR_HEIGHT, 25);

    return { top, height };
  };

  const dayEvents = getDayEvents();

  return (
    <View className="flex-1 bg-[#121212]">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <View className="flex-row">
          {/* Time labels column */}
          <View style={{ width: TIME_LABEL_WIDTH }}>
            {hours.map(hour => (
              <View
                key={hour}
                style={{ height: HOUR_HEIGHT }}
                className="justify-start pr-2"
              >
                <Text className="text-xs text-gray-500 text-right" style={{ marginTop: -6 }}>
                  {formatHour(hour)}
                </Text>
              </View>
            ))}
          </View>

          {/* Events column */}
          <View className="flex-1 relative" style={{ height: 24 * HOUR_HEIGHT }}>
            {/* Hour grid lines */}
            {hours.map(hour => (
              <View
                key={hour}
                style={{
                  position: 'absolute',
                  top: hour * HOUR_HEIGHT,
                  left: 0,
                  right: 0,
                  height: 1,
                  backgroundColor: '#2C2C2C'
                }}
              />
            ))}

            {/* Current time indicator */}
            {isSameDay(selectedDate, new Date()) && (
              <View
                style={{
                  position: 'absolute',
                  top: (new Date().getHours() + new Date().getMinutes() / 60) * HOUR_HEIGHT,
                  left: 0,
                  right: 0,
                  flexDirection: 'row',
                  alignItems: 'center',
                  zIndex: 10
                }}
              >
                <View className="w-2 h-2 rounded-full bg-red-500" />
                <View className="flex-1 h-0.5 bg-red-500" />
              </View>
            )}

            {/* Events */}
            {dayEvents.map(event => {
              const { top, height } = getEventPosition(event);
              return (
                <TouchableOpacity
                  key={event.id}
                  onPress={() => onEventClick(event)}
                  style={{
                    position: 'absolute',
                    top,
                    left: 4,
                    right: 4,
                    height,
                    backgroundColor: event.color || '#6149BA',
                    borderRadius: 6,
                    padding: 6,
                    overflow: 'hidden'
                  }}
                  activeOpacity={0.8}
                >
                  <Text
                    className="text-white font-medium text-sm"
                    numberOfLines={1}
                  >
                    {event.title}
                  </Text>
                  {height > 40 && (
                    <Text className="text-white text-xs opacity-90" numberOfLines={1}>
                      {formatEventTime(event)}
                    </Text>
                  )}
                  {height > 60 && event.description && (
                    <Text className="text-white text-xs opacity-75 mt-1" numberOfLines={2}>
                      {event.description}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
