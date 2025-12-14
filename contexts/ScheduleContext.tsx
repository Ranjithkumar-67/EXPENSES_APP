import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useEffect, useState } from 'react';

export type ScheduleItem = {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  completed: boolean;
  createdAt: string;
};

const SCHEDULE_STORAGE_KEY = '@unipocket_schedule';

export const [ScheduleProvider, useSchedule] = createContextHook(() => {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    try {
      const stored = await AsyncStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (stored) {
        setScheduleItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load schedule:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSchedule = async (newSchedule: ScheduleItem[]) => {
    try {
      await AsyncStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(newSchedule));
      setScheduleItems(newSchedule);
    } catch (error) {
      console.error('Failed to save schedule:', error);
    }
  };

  const addScheduleItem = (item: Omit<ScheduleItem, 'id' | 'createdAt'>) => {
    const newItem: ScheduleItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const newSchedule = [...scheduleItems, newItem];
    saveSchedule(newSchedule);
  };

  const updateScheduleItem = (id: string, updates: Partial<ScheduleItem>) => {
    const newSchedule = scheduleItems.map(s =>
      s.id === id ? { ...s, ...updates } : s
    );
    saveSchedule(newSchedule);
  };

  const deleteScheduleItem = (id: string) => {
    const newSchedule = scheduleItems.filter(s => s.id !== id);
    saveSchedule(newSchedule);
  };

  const toggleScheduleItem = (id: string) => {
    const newSchedule = scheduleItems.map(s =>
      s.id === id ? { ...s, completed: !s.completed } : s
    );
    saveSchedule(newSchedule);
  };

  return {
    scheduleItems,
    isLoading,
    addScheduleItem,
    updateScheduleItem,
    deleteScheduleItem,
    toggleScheduleItem,
  };
});
