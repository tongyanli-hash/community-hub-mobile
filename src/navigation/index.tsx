import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ReadingListScreen from '../screens/ReadingListScreen';
import DomainsScreen from '../screens/DomainsScreen';
import DomainDetailScreen from '../screens/DomainDetailScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ResourcesScreen from '../screens/ResourcesScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  DomainDetail: { domainId: string };
};

export type TabParamList = {
  Home: undefined;
  ReadingList: undefined;
  Domains: undefined;
  Community: undefined;
  Resources: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.sidebar,
          borderTopColor: 'rgba(255,255,255,0.08)',
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 16,
          paddingTop: 10,
        },
        tabBarActiveTintColor: Colors.primaryLight,
        tabBarInactiveTintColor: Colors.sidebarText,
        tabBarLabelStyle: {
          fontSize: Typography.xs,
          fontFamily: Typography.bodyMedium,
          marginTop: 2,
        },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Feather.glyphMap> = {
            Home: 'home',
            ReadingList: 'book-open',
            Domains: 'layers',
            Community: 'users',
            Resources: 'archive',
          };
          return <Feather name={icons[route.name]} size={size - 2} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="ReadingList" component={ReadingListScreen} options={{ title: 'Reading List' }} />
      <Tab.Screen name="Domains" component={DomainsScreen} options={{ title: 'Domains' }} />
      <Tab.Screen name="Community" component={CommunityScreen} options={{ title: 'Community' }} />
      <Tab.Screen name="Resources" component={ResourcesScreen} options={{ title: 'Resources' }} />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen
          name="DomainDetail"
          component={DomainDetailScreen}
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: Colors.sidebar },
            headerTintColor: Colors.textInverse,
            headerTitleStyle: { fontFamily: Typography.displayFont, fontSize: Typography.md },
            headerBackTitle: 'Domains',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
