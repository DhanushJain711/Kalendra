import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ViewMode } from '@/types/event';

interface CalendarHeaderProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onAddEvent: () => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentView,
  onViewChange,
  selectedDate,
  onDateChange,
  onAddEvent
}) => {
  const formatDate = () => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long'
    };

    if (currentView === 'daily') {
      options.day = 'numeric';
    } else if (currentView === 'weekly') {
      const weekStart = new Date(selectedDate);
      weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);

      if (weekStart.getMonth() === weekEnd.getMonth()) {
        return `${weekStart.getDate()} - ${weekEnd.getDate()} ${weekStart.toLocaleString('default', {
          month: 'long'
        })} ${weekStart.getFullYear()}`;
      } else {
        return `${weekStart.getDate()} ${weekStart.toLocaleString('default', {
          month: 'short'
        })} - ${weekEnd.getDate()} ${weekEnd.toLocaleString('default', {
          month: 'short'
        })} ${weekStart.getFullYear()}`;
      }
    }

    return selectedDate.toLocaleString('default', options);
  };

  const navigatePrevious = () => {
    const newDate = new Date(selectedDate);
    if (currentView === 'monthly') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (currentView === 'weekly') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() - 1);
    }
    onDateChange(newDate);
  };

  const navigateNext = () => {
    const newDate = new Date(selectedDate);
    if (currentView === 'monthly') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (currentView === 'weekly') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setDate(newDate.getDate() + 1);
    }
    onDateChange(newDate);
  };

  const navigateToday = () => {
    onDateChange(new Date());
  };

  return (
    <View className="bg-[#1A1A1A] shadow-md">
      <View className="p-3">
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            <Text className="text-xl font-medium text-white">{formatDate()}</Text>
          </View>
          <TouchableOpacity
            onPress={onAddEvent}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#6149BA] active:bg-opacity-90"
            accessibilityLabel="Add event"
          >
            <Text className="text-white text-xl font-bold">+</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center space-x-1">
            <TouchableOpacity
              onPress={navigateToday}
              className="px-3 py-1 bg-[#2C2C2C] active:bg-[#383838] rounded-full"
            >
              <Text className="text-sm text-white">Today</Text>
            </TouchableOpacity>

            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={navigatePrevious}
                className="p-1 rounded-full active:bg-[#2C2C2C]"
              >
                <Text className="text-white text-xl">‹</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={navigateNext}
                className="p-1 rounded-full active:bg-[#2C2C2C]"
              >
                <Text className="text-white text-xl">›</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="flex-row bg-[#2C2C2C] rounded-full overflow-hidden">
            <TouchableOpacity
              onPress={() => onViewChange('monthly')}
              className={`px-3 py-1 ${currentView === 'monthly' ? 'bg-[#6149BA]' : 'active:bg-[#383838]'}`}
            >
              <Text className={`text-xs ${currentView === 'monthly' ? 'text-white' : 'text-gray-300'}`}>
                Month
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onViewChange('weekly')}
              className={`px-3 py-1 ${currentView === 'weekly' ? 'bg-[#6149BA]' : 'active:bg-[#383838]'}`}
            >
              <Text className={`text-xs ${currentView === 'weekly' ? 'text-white' : 'text-gray-300'}`}>
                Week
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onViewChange('daily')}
              className={`px-3 py-1 ${currentView === 'daily' ? 'bg-[#6149BA]' : 'active:bg-[#383838]'}`}
            >
              <Text className={`text-xs ${currentView === 'daily' ? 'text-white' : 'text-gray-300'}`}>
                Day
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};