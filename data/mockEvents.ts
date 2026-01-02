import { CalendarEvent } from '@/types/event';

const today = new Date();
const getDate = (daysFromToday: number, hours: number, minutes: number = 0) => {
  const date = new Date(today);
  date.setDate(today.getDate() + daysFromToday);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

export const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Meeting',
    description: 'Weekly team sync and planning session',
    startTime: getDate(1, 9, 0), // Tomorrow at 9:00 AM
    endTime: getDate(1, 10, 0), // Tomorrow at 10:00 AM
    color: 'blue',
  },
  {
    id: '2',
    title: 'Doctor Appointment',
    description: 'Annual checkup',
    startTime: getDate(3, 14, 30), // 3 days from today at 2:30 PM
    endTime: getDate(3, 15, 30), // 3 days from today at 3:30 PM
    color: 'green',
  },
  {
    id: '3',
    title: 'Lunch with Sarah',
    startTime: getDate(4, 12, 0), // 4 days from today at 12:00 PM
    endTime: getDate(4, 13, 30), // 4 days from today at 1:30 PM
    color: 'orange',
  },
  {
    id: '4',
    title: 'Project Deadline',
    description: 'Final presentation for Q4 project',
    startTime: getDate(6, 10, 0), // 6 days from today at 10:00 AM
    endTime: getDate(6, 12, 0), // 6 days from today at 12:00 PM
    color: 'red',
  },
  {
    id: '5',
    title: 'Gym Session',
    startTime: getDate(2, 18, 0), // 2 days from today at 6:00 PM
    endTime: getDate(2, 19, 30), // 2 days from today at 7:30 PM
    color: 'purple',
  },
  {
    id: '6',
    title: 'Conference Call',
    description: 'Client presentation and feedback session',
    startTime: getDate(5, 15, 0), // 5 days from today at 3:00 PM
    endTime: getDate(5, 16, 0), // 5 days from today at 4:00 PM
    color: 'blue',
  },
  {
    id: '7',
    title: 'Today\'s Meeting',
    description: 'Important meeting today',
    startTime: getDate(0, 14, 0), // Today at 2:00 PM
    endTime: getDate(0, 15, 0), // Today at 3:00 PM
    color: 'red',
  },
];