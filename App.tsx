/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import Header from './src/components/Header';
import TabBar from './src/components/TabBar';
import BasicScreen from './src/screens/BasicScreen';
import AdvancedScreen from './src/screens/AdvancedScreen';
import SearchScreen from './src/screens/SearchScreen';
import SagarScreen from './src/screens/SagarScreen';

function App() {
  const [activeTab, setActiveTab] = useState('Basic');

  const renderContent = () => {
    switch (activeTab) {
      case 'Basic':
        return <BasicScreen />;
      case 'Search':
        return <SearchScreen />;
      case 'Advance':
        return <AdvancedScreen />;
      case 'SagarRN':
        return <SagarScreen />;
      default:
        return <BasicScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header activeTab={activeTab} />
      <View style={styles.content}>{renderContent()}</View>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
});

export default App;
