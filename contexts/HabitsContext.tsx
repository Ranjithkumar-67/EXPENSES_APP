import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useEffect, useState } from 'react';

export type Habit = {
  id: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  streak: number;
  lastCompleted?: string;
  createdAt: string;
};

const HABITS_STORAGE_KEY = '@unipocket_habits';

export const [HabitsProvider, useHabits] = createContextHook(() => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const stored = await AsyncStorage.getItem(HABITS_STORAGE_KEY);
      if (stored) {
        setHabits(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load habits:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveHabits = async (newHabits: Habit[]) => {
    try {
      await AsyncStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(newHabits));
      setHabits(newHabits);
    } catch (error) {
      console.error('Failed to save habits:', error);
    }
  };

  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt' | 'streak'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      streak: 0,
    };
    const newHabits = [...habits, newHabit];
    saveHabits(newHabits);
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    const newHabits = habits.map(h =>
      h.id === id ? { ...h, ...updates } : h
    );
    saveHabits(newHabits);
  };

  const deleteHabit = (id: string) => {
    const newHabits = habits.filter(h => h.id !== id);
    saveHabits(newHabits);
  };

  const completeHabit = (id: string) => {
    const newHabits = habits.map(h =>
      h.id === id ? { ...h, lastCompleted: new Date().toISOString(), streak: h.streak + 1 } : h
    );
    saveHabits(newHabits);
  };

  return {
    habits,
    isLoading,
    addHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
  };
});
