import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface AddEventModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  initialDate: Date;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({
  visible,
  onClose,
  onSave,
  initialDate
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(initialDate.toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endDate, setEndDate] = useState(initialDate.toISOString().split('T')[0]);
  const [endTime, setEndTime] = useState('10:00');
  const [color, setColor] = useState('#6149BA');

  const colorOptions = [
    '#6149BA', // Purple
    '#4285F4', // Blue
    '#0F9D58', // Green
    '#F4B400', // Yellow
    '#DB4437', // Red
    '#4E3A98'  // Dark Purple
  ];

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for the event');
      return;
    }

    const start = new Date(`${startDate}T${startTime}`);
    const end = new Date(`${endDate}T${endTime}`);

    if (start >= end) {
      Alert.alert('Error', 'End time must be after start time');
      return;
    }

    const newEvent: CalendarEvent = {
      id: '',
      title: title.trim(),
      description: description.trim(),
      start,
      end,
      color
    };

    onSave(newEvent);

    // Reset form
    setTitle('');
    setDescription('');
    setStartDate(initialDate.toISOString().split('T')[0]);
    setStartTime('09:00');
    setEndDate(initialDate.toISOString().split('T')[0]);
    setEndTime('10:00');
    setColor('#6149BA');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-[#1A1A1A]">
        {/* Header */}
        <View className="flex-row justify-between items-center p-4 border-b border-[#2C2C2C]">
          <Text className="text-xl font-medium text-white">Add Event</Text>
          <TouchableOpacity
            onPress={onClose}
            className="p-1 rounded-full active:bg-[#2C2C2C]"
          >
            <Text className="text-white text-xl">×</Text>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          {/* Title */}
          <View className="mb-4">
            <Text className="block text-sm font-medium text-gray-300 mb-1">
              Title
            </Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Event title"
              placeholderTextColor="#9CA3AF"
              className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              autoFocus
            />
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className="block text-sm font-medium text-gray-300 mb-1">
              Description
            </Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Event description (optional)"
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
              className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              textAlignVertical="top"
            />
          </View>

          {/* Start Date and Time */}
          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <Text className="block text-sm font-medium text-gray-300 mb-1">
                Start Date
              </Text>
              <TextInput
                value={startDate}
                onChangeText={setStartDate}
                className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              />
            </View>
            <View className="flex-1">
              <Text className="block text-sm font-medium text-gray-300 mb-1">
                Start Time
              </Text>
              <TextInput
                value={startTime}
                onChangeText={setStartTime}
                className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              />
            </View>
          </View>

          {/* End Date and Time */}
          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <Text className="block text-sm font-medium text-gray-300 mb-1">
                End Date
              </Text>
              <TextInput
                value={endDate}
                onChangeText={setEndDate}
                className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              />
            </View>
            <View className="flex-1">
              <Text className="block text-sm font-medium text-gray-300 mb-1">
                End Time
              </Text>
              <TextInput
                value={endTime}
                onChangeText={setEndTime}
                className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
              />
            </View>
          </View>

          {/* Color */}
          <View className="mb-6">
            <Text className="block text-sm font-medium text-gray-300 mb-2">
              Color
            </Text>
            <View className="flex-row space-x-3">
              {colorOptions.map(colorOption => (
                <TouchableOpacity
                  key={colorOption}
                  onPress={() => setColor(colorOption)}
                  style={{
                    backgroundColor: colorOption,
                    borderWidth: color === colorOption ? 2 : 0,
                    borderColor: 'white'
                  }}
                  className="w-8 h-8 rounded-full"
                />
              ))}
            </View>
          </View>

          {/* Buttons */}
          <View className="flex-row justify-end space-x-3 pt-4">
            <TouchableOpacity
              onPress={onClose}
              className="px-4 py-2.5 bg-[#2C2C2C] active:bg-[#383838] rounded-lg"
            >
              <Text className="text-sm text-white">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              className="px-4 py-2.5 bg-[#6149BA] active:bg-opacity-90 rounded-lg"
            >
              <Text className="text-sm text-white">Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};