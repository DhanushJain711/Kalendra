import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface WeeklyViewProps {
  selectedDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

const HOUR_HEIGHT = 60;
const TIME_LABEL_WIDTH = 45;
const DAY_COLUMN_WIDTH = 100;

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  selectedDate,
  events,
  onEventClick
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const headerScrollRef = useRef<ScrollView>(null);
  const bodyScrollRef = useRef<ScrollView>(null);
  const isScrollingHeader = useRef(false);
  const isScrollingBody = useRef(false);

  const handleHeaderScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isScrollingBody.current) return;
    isScrollingHeader.current = true;
    const offsetX = event.nativeEvent.contentOffset.x;
    bodyScrollRef.current?.scrollTo({ x: offsetX, animated: false });
    setTimeout(() => { isScrollingHeader.current = false; }, 50);
  };

  const handleBodyScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isScrollingHeader.current) return;
    isScrollingBody.current = true;
    const offsetX = event.nativeEvent.contentOffset.x;
    headerScrollRef.current?.scrollTo({ x: offsetX, animated: false });
    setTimeout(() => { isScrollingBody.current = false; }, 50);
  };

  const getDaysInWeek = () => {
    const date = new Date(selectedDate);
    const day = date.getDay();
    date.setDate(date.getDate() - day);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const weekDay = new Date(date);
      days.push({
        date: weekDay,
        isToday: isSameDay(weekDay, new Date())
      });
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  };

  const getEventsForDay = (date: Date) => {
    return events.filter(event => isSameDay(event.start, date))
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
    const height = Math.max(durationHours * HOUR_HEIGHT, 20);

    return { top, height };
  };

  const days = getDaysInWeek();
  const screenWidth = Dimensions.get('window').width;
  const availableWidth = screenWidth - TIME_LABEL_WIDTH;
  const dayWidth = Math.max(availableWidth / 7, DAY_COLUMN_WIDTH);
  const totalWidth = dayWidth * 7;
  const needsHorizontalScroll = totalWidth > availableWidth;

  return (
    <View className="flex-1 bg-[#121212]">
      {/* Fixed Day Headers */}
      <View className="flex-row border-b border-[#2C2C2C]">
        {/* Empty space for time column */}
        <View style={{ width: TIME_LABEL_WIDTH }} />

        {/* Day headers - horizontal scroll synced with body */}
        <ScrollView
          ref={headerScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEnabled={needsHorizontalScroll}
          onScroll={handleHeaderScroll}
          scrollEventThrottle={16}
        >
          <View className="flex-row">
            {days.map((day, index) => (
              <View
                key={index}
                style={{ width: dayWidth }}
                className="items-center py-2 border-l border-[#2C2C2C]"
              >
                <Text className={`text-xs font-medium ${
                  day.isToday ? 'text-[#6149BA]' : 'text-gray-500'
                }`}>
                  {dayNames[index]}
                </Text>
                <View className={`w-8 h-8 rounded-full items-center justify-center mt-1 ${
                  day.isToday ? 'bg-[#6149BA]' : ''
                }`}>
                  <Text className={`text-lg font-medium ${
                    day.isToday ? 'text-white' : 'text-white'
                  }`}>
                    {day.date.getDate()}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Scrollable Time Grid */}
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
                className="justify-start pr-1"
              >
                <Text className="text-[10px] text-gray-500 text-right" style={{ marginTop: -6 }}>
                  {formatHour(hour)}
                </Text>
              </View>
            ))}
          </View>

          {/* Day columns - horizontal scroll synced with header */}
          <ScrollView
            ref={bodyScrollRef}
            horizontal
            showsHorizontalScrollIndicator={needsHorizontalScroll}
            scrollEnabled={needsHorizontalScroll}
            onScroll={handleBodyScroll}
            scrollEventThrottle={16}
          >
            <View className="flex-row" style={{ height: 24 * HOUR_HEIGHT }}>
              {days.map((day, dayIndex) => {
                const dayEvents = getEventsForDay(day.date);
                return (
                  <View
                    key={dayIndex}
                    style={{ width: dayWidth, height: 24 * HOUR_HEIGHT }}
                    className="relative border-l border-[#2C2C2C]"
                  >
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
                    {day.isToday && (
                      <View
                        style={{
                          position: 'absolute',
                          top: (new Date().getHours() + new Date().getMinutes() / 60) * HOUR_HEIGHT,
                          left: 0,
                          right: 0,
                          zIndex: 10,
                          flexDirection: 'row',
                          alignItems: 'center'
                        }}
                      >
                        <View
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#EF4444',
                            marginLeft: -4
                          }}
                        />
                        <View style={{ flex: 1, height: 2, backgroundColor: '#EF4444' }} />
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
                            left: 2,
                            right: 2,
                            height,
                            backgroundColor: event.color || '#6149BA',
                            borderRadius: 4,
                            padding: 4,
                            overflow: 'hidden'
                          }}
                          activeOpacity={0.8}
                        >
                          <Text
                            className="text-white font-medium"
                            style={{ fontSize: 11 }}
                            numberOfLines={1}
                          >
                            {event.title}
                          </Text>
                          {height > 35 && (
                            <Text
                              className="text-white opacity-90"
                              style={{ fontSize: 9 }}
                              numberOfLines={1}
                            >
                              {formatEventTime(event)}
                            </Text>
                          )}
                          {height > 55 && event.description && (
                            <Text
                              className="text-white opacity-75"
                              style={{ fontSize: 9 }}
                              numberOfLines={1}
                            >
                              {event.description}
                            </Text>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};
