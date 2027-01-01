import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface TabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  const tabs = ['Basic', 'Search','Advance', 'SagarRN'];

  return (
    <View style={styles.footer}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.tab,
            activeTab === tab && (tab === 'SagarRN' ? styles.sagarActiveTab : styles.activeTab),
          ]}
          onPress={() => onTabChange(tab)}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'SagarRN' && styles.sagarTabText,
              activeTab === tab && (tab === 'SagarRN' ? styles.sagarActiveTabText : styles.activeTabText),
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingVertical: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#61dafb',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#20232a',
    fontWeight: 'bold',
  },
  sagarActiveTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#6200ee',
    backgroundColor: '#f8f5ff',
  },
  sagarTabText: {
    color: '#8b5cf6',
    fontWeight: '600',
  },
  sagarActiveTabText: {
    color: '#6200ee',
    fontWeight: 'bold',
    fontSize: 17,
  },
});

export default TabBar;
