import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CalendarEvent, ViewMode } from '@/types/event';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';
import { DayView } from './DayView';

interface CalendarProps {
  events: CalendarEvent[];
  onEventPress?: (event: CalendarEvent) => void;
  onDatePress?: (date: Date) => void;
  onAddEvent?: () => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  events,
  onEventPress,
  onDatePress,
  onAddEvent,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('month');

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);

    if (viewMode === 'month') {
      newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    } else if (viewMode === 'week') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    }

    setCurrentDate(newDate);
  };

  const getHeaderTitle = () => {
    const options: Intl.DateTimeFormatOptions = {
      month: 'long',
      year: 'numeric',
    };

    if (viewMode === 'day') {
      options.weekday = 'long';
      options.day = 'numeric';
    }

    return currentDate.toLocaleDateString('en-US', options);
  };

  const renderViewModeButtons = () => (
    <View className="flex-row bg-gray-100 rounded-lg p-1 mx-4 mb-4">
      {(['month', 'week', 'day'] as ViewMode[]).map((mode) => (
        <TouchableOpacity
          key={mode}
          onPress={() => setViewMode(mode)}
          className={`flex-1 py-2 rounded-md ${
            viewMode === mode ? 'bg-white shadow-sm' : ''
          }`}
        >
          <Text
            className={`text-center capitalize font-medium ${
              viewMode === mode ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            {mode}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderCalendarView = () => {
    const commonProps = {
      currentDate,
      events,
      onEventPress,
      onDatePress,
    };

    switch (viewMode) {
      case 'month':
        return <MonthView {...commonProps} />;
      case 'week':
        return <WeekView {...commonProps} />;
      case 'day':
        return <DayView {...commonProps} />;
      default:
        return <MonthView {...commonProps} />;
    }
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-blue-600">
        <TouchableOpacity
          onPress={() => navigateDate('prev')}
          className="p-2"
        >
          <Text className="text-white font-bold text-lg">‹</Text>
        </TouchableOpacity>

        <Text className="text-white font-semibold text-lg">
          {getHeaderTitle()}
        </Text>

        <TouchableOpacity
          onPress={() => navigateDate('next')}
          className="p-2"
        >
          <Text className="text-white font-bold text-lg">›</Text>
        </TouchableOpacity>
      </View>

      {/* View Mode Selector */}
      {renderViewModeButtons()}

      {/* Calendar Content */}
      <ScrollView className="flex-1">
        {renderCalendarView()}
      </ScrollView>

      {/* Add Event FAB */}
      <TouchableOpacity
        onPress={onAddEvent}
        className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white font-bold text-2xl">+</Text>
      </TouchableOpacity>
    </View>
  );
};