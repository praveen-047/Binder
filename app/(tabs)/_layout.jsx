import React from 'react';
import { Tabs } from 'expo-router';
import { View, StyleSheet,Text,Alert } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';


export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#5B3DF5',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <Entypo name="home" size={24} color="black" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="files"
        options={{
          title: 'Files',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <Entypo name="folder" size={24} color="black" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="starred"
        options={{
          title: 'Starred',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <FontAwesome name="star" size={24} color="black" />   
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="new"
        options={{
          title: 'New',
          tabBarIcon: () => (
            <View style={styles.newButton}>
              <Entypo name="plus" size={24} color="white" />
            </View>
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            Alert.alert('Add to folder', 'Bottom sheet will open here!');
          },
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 76,
    paddingTop: 8,
    paddingBottom: 17,
    backgroundColor: '#FFFFFF',
    borderTopColor: '#F3F4F6',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
  iconPill: {
    paddingVertical: 6,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',

  },
  iconPillActive: {
    backgroundColor: '#EFEAFF',
    borderRadius: 10,
  },
  newButton: {
    backgroundColor: '#5135A5',
    paddingVertical: 6,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
});