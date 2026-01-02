import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import { CalendarEvent } from '@/types/event';

interface ViewEventModalProps {
  visible: boolean;
  event: CalendarEvent;
  onClose: () => void;
  onUpdate: (event: CalendarEvent) => void;
  onDelete: (eventId: string) => void;
}

export const ViewEventModal: React.FC<ViewEventModalProps> = ({
  visible,
  event,
  onClose,
  onUpdate,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(event.title);
  const [description, setDescription] = useState(event.description || '');
  const [startDate, setStartDate] = useState(event.start.toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState(
    `${event.start.getHours().toString().padStart(2, '0')}:${event.start.getMinutes().toString().padStart(2, '0')}`
  );
  const [endDate, setEndDate] = useState(event.end.toISOString().split('T')[0]);
  const [endTime, setEndTime] = useState(
    `${event.end.getHours().toString().padStart(2, '0')}:${event.end.getMinutes().toString().padStart(2, '0')}`
  );
  const [color, setColor] = useState(event.color || '#6149BA');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const colorOptions = [
    '#6149BA', // Purple
    '#4285F4', // Blue
    '#0F9D58', // Green
    '#F4B400', // Yellow
    '#DB4437', // Red
    '#4E3A98'  // Dark Purple
  ];

  const handleUpdate = () => {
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

    const updatedEvent: CalendarEvent = {
      ...event,
      title: title.trim(),
      description: description.trim(),
      start,
      end,
      color
    };

    onUpdate(updatedEvent);
    setIsEditing(false);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            onDelete(event.id);
            setShowDeleteConfirm(false);
          }
        }
      ]
    );
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours === 0 ? '12' : hours > 12 ? hours - 12 : hours}:${minutes} ${hours >= 12 ? 'PM' : 'AM'}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleString('default', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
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
          <Text className="text-xl font-medium text-white">
            {isEditing ? 'Edit Event' : 'Event Details'}
          </Text>
          <View className="flex-row items-center space-x-2">
            {!isEditing && (
              <>
                <TouchableOpacity
                  onPress={() => setIsEditing(true)}
                  className="p-1.5 rounded-full active:bg-[#2C2C2C]"
                >
                  <Text className="text-gray-300 text-lg">✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleDelete}
                  className="p-1.5 rounded-full active:bg-[#2C2C2C]"
                >
                  <Text className="text-gray-300 text-lg">🗑️</Text>
                </TouchableOpacity>
              </>
            )}
            <TouchableOpacity
              onPress={onClose}
              className="p-1.5 rounded-full active:bg-[#2C2C2C]"
            >
              <Text className="text-white text-xl">×</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView className="flex-1 p-4">
          {isEditing ? (
            <View className="space-y-4">
              {/* Title */}
              <View>
                <Text className="block text-sm font-medium text-gray-300 mb-1">
                  Title
                </Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
                />
              </View>

              {/* Description */}
              <View>
                <Text className="block text-sm font-medium text-gray-300 mb-1">
                  Description
                </Text>
                <TextInput
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={4}
                  className="w-full px-3 py-2.5 bg-[#2C2C2C] border border-[#383838] rounded-lg text-white"
                  textAlignVertical="top"
                />
              </View>

              {/* Start Date and Time */}
              <View className="flex-row gap-4">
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
              <View className="flex-row gap-4">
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
              <View>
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
                  onPress={() => setIsEditing(false)}
                  className="px-4 py-2.5 bg-[#2C2C2C] active:bg-[#383838] rounded-lg"
                >
                  <Text className="text-sm text-white">Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleUpdate}
                  className="px-4 py-2.5 bg-[#6149BA] active:bg-opacity-90 rounded-lg"
                >
                  <Text className="text-sm text-white">Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View className="space-y-4 py-1">
              {/* Event Title with Color Bar */}
              <View className="flex-row items-center space-y-1">
                <View
                  className="w-3 h-12 rounded-md mr-3"
                  style={{
                    backgroundColor: event.color || '#6149BA'
                  }}
                />
                <Text className="text-xl font-medium text-white flex-1">
                  {event.title}
                </Text>
              </View>

              {/* Event Details */}
              <View className="space-y-3 mt-4">
                <View className="flex-row">
                  <Text className="text-gray-400 w-20 text-sm">When:</Text>
                  <View className="flex-1">
                    {formatDate(event.start) === formatDate(event.end) ? (
                      <Text className="text-white text-sm">
                        {formatDate(event.start)}, {formatTime(event.start)} - {formatTime(event.end)}
                      </Text>
                    ) : (
                      <View>
                        <Text className="text-white text-sm">
                          {formatDate(event.start)} {formatTime(event.start)} -
                        </Text>
                        <Text className="text-white text-sm">
                          {formatDate(event.end)} {formatTime(event.end)}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                {event.description && (
                  <View className="flex-row">
                    <Text className="text-gray-400 w-20 text-sm">Details:</Text>
                    <Text className="text-white text-sm flex-1">
                      {event.description}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};