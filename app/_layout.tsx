import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ExpenseProvider } from '../contexts/ExpenseContext';
import { HabitsProvider } from '../contexts/HabitsContext';
import { NotesProvider } from '../contexts/NotesContext';
import { TasksProvider } from '../contexts/TasksContext';
import { ScheduleProvider } from '../contexts/ScheduleContext';

export default function Layout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider>
      <ExpenseProvider>
        <HabitsProvider>
          <NotesProvider>
            <TasksProvider>
              <ScheduleProvider>
                <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colorScheme === 'dark' ? '#1f2937' : '#ffffff',
            borderTopColor: colorScheme === 'dark' ? '#374151' : '#e5e7eb',
          },
          tabBarActiveTintColor: colorScheme === 'dark' ? '#60a5fa' : '#3b82f6',
          tabBarInactiveTintColor: colorScheme === 'dark' ? '#9ca3af' : '#6b7280',
        }}
      >
        <Tabs.Screen
          name="TABS/index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => <HomeIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/transactions"
          options={{
            title: 'Transactions',
            tabBarIcon: ({ color, size }) => <WalletIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/analytics"
          options={{
            title: 'Analytics',
            tabBarIcon: ({ color, size }) => <BarChartIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/habits"
          options={{
            title: 'Habits',
            tabBarIcon: ({ color, size }) => <TargetIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/tasks"
          options={{
            title: 'Tasks',
            tabBarIcon: ({ color, size }) => <CheckSquareIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/notes"
          options={{
            title: 'Notes',
            tabBarIcon: ({ color, size }) => <FileTextIcon color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="TABS/settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => <SettingsIcon color={color} size={size} />,
          }}
        />
                </Tabs>
              </ScheduleProvider>
            </TasksProvider>
          </NotesProvider>
        </HabitsProvider>
      </ExpenseProvider>
    </ThemeProvider>
  );
}

// Import icons from lucide-react-native
import { Home, Wallet, BarChart3, Target, CheckSquare, FileText, Settings } from 'lucide-react-native';

const HomeIcon = Home;
const WalletIcon = Wallet;
const BarChartIcon = BarChart3;
const TargetIcon = Target;
const CheckSquareIcon = CheckSquare;
const FileTextIcon = FileText;
const SettingsIcon = Settings;
