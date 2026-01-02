import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
} from 'react-native';
import { CalendarEvent } from '@/types/event';

interface EventFormProps {
  visible: boolean;
  event?: CalendarEvent;
  initialDate?: Date;
  onSave: (event: CalendarEvent) => void;
  onCancel: () => void;
  onDelete?: (eventId: string) => void;
}

export const EventForm: React.FC<EventFormProps> = ({
  visible,
  event,
  initialDate,
  onSave,
  onCancel,
  onDelete,
}) => {
  const [title, setTitle] = useState(event?.title || '');
  const [description, setDescription] = useState(event?.description || '');
  const [startTime, setStartTime] = useState(
    event?.startTime || initialDate || new Date()
  );
  const [endTime, setEndTime] = useState(
    event?.endTime || new Date((initialDate || new Date()).getTime() + 60 * 60 * 1000)
  );
  const [color, setColor] = useState(event?.color || 'blue');

  const colors = [
    { name: 'blue', bg: 'bg-blue-500', text: 'Blue' },
    { name: 'green', bg: 'bg-green-500', text: 'Green' },
    { name: 'red', bg: 'bg-red-500', text: 'Red' },
    { name: 'purple', bg: 'bg-purple-500', text: 'Purple' },
    { name: 'orange', bg: 'bg-orange-500', text: 'Orange' },
    { name: 'yellow', bg: 'bg-yellow-500', text: 'Yellow' },
  ];

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    const eventData: CalendarEvent = {
      id: event?.id || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      startTime,
      endTime,
      color,
    };

    onSave(eventData);
    resetForm();
  };

  const handleDelete = () => {
    if (event && onDelete) {
      onDelete(event.id);
      resetForm();
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStartTime(new Date());
    setEndTime(new Date(Date.now() + 60 * 60 * 1000));
    setColor('blue');
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const adjustTime = (date: Date, minutes: number) => {
    const newDate = new Date(date);
    newDate.setMinutes(newDate.getMinutes() + minutes);
    return newDate;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onCancel}
    >
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200">
          <TouchableOpacity onPress={onCancel}>
            <Text className="text-blue-600 font-medium text-lg">Cancel</Text>
          </TouchableOpacity>
          <Text className="font-semibold text-lg">
            {event ? 'Edit Event' : 'New Event'}
          </Text>
          <TouchableOpacity
            onPress={handleSave}
            className={`px-4 py-2 rounded-lg ${
              title.trim() ? 'bg-blue-600' : 'bg-gray-300'
            }`}
            disabled={!title.trim()}
          >
            <Text className={`font-medium ${title.trim() ? 'text-white' : 'text-gray-500'}`}>
              Save
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 px-4 py-6">
          {/* Title */}
          <View className="mb-6">
            <Text className="text-gray-700 font-medium mb-2">Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Event title"
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              autoFocus
            />
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text className="text-gray-700 font-medium mb-2">Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Event description"
              multiline
              numberOfLines={3}
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              style={{ textAlignVertical: 'top' }}
            />
          </View>

          {/* Date & Time */}
          <View className="mb-6">
            <Text className="text-gray-700 font-medium mb-2">When</Text>

            {/* Start Time */}
            <View className="flex-row items-center justify-between mb-3 p-3 bg-gray-50 rounded-lg">
              <View>
                <Text className="text-sm text-gray-600">Starts</Text>
                <Text className="font-medium">
                  {formatDate(startTime)} at {formatTime(startTime)}
                </Text>
              </View>
              <View className="flex-row">
                <TouchableOpacity
                  onPress={() => setStartTime(adjustTime(startTime, -15))}
                  className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center mr-2"
                >
                  <Text className="text-gray-600 font-bold">-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStartTime(adjustTime(startTime, 15))}
                  className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center"
                >
                  <Text className="text-gray-600 font-bold">+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* End Time */}
            <View className="flex-row items-center justify-between p-3 bg-gray-50 rounded-lg">
              <View>
                <Text className="text-sm text-gray-600">Ends</Text>
                <Text className="font-medium">
                  {formatDate(endTime)} at {formatTime(endTime)}
                </Text>
              </View>
              <View className="flex-row">
                <TouchableOpacity
                  onPress={() => setEndTime(adjustTime(endTime, -15))}
                  className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center mr-2"
                >
                  <Text className="text-gray-600 font-bold">-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setEndTime(adjustTime(endTime, 15))}
                  className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center"
                >
                  <Text className="text-gray-600 font-bold">+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Color */}
          <View className="mb-6">
            <Text className="text-gray-700 font-medium mb-2">Color</Text>
            <View className="flex-row flex-wrap">
              {colors.map((colorOption) => (
                <TouchableOpacity
                  key={colorOption.name}
                  onPress={() => setColor(colorOption.name)}
                  className={`flex-row items-center mr-4 mb-2 px-3 py-2 rounded-lg border-2 ${
                    color === colorOption.name
                      ? 'border-gray-400 bg-gray-100'
                      : 'border-gray-200'
                  }`}
                >
                  <View className={`w-5 h-5 rounded-full mr-2 ${colorOption.bg}`} />
                  <Text className="text-gray-700">{colorOption.text}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Delete Button (only for existing events) */}
          {event && onDelete && (
            <TouchableOpacity
              onPress={handleDelete}
              className="bg-red-600 py-3 rounded-lg items-center mt-4"
            >
              <Text className="text-white font-medium text-base">Delete Event</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};