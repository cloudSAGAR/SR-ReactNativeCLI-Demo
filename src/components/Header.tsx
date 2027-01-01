import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface HeaderProps {
  activeTab?: string;
}

const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'Search':
        return 'React Native - Search';
      case 'Advance':
        return 'React Native - Advance Components';
      default:
        return 'React Native Tutorial App';
    }
  };

  const getHeaderSubtitle = () => {
    switch (activeTab) {
      case 'Search':
        return 'Search & Filter Demo';
      case 'Advance':
        return 'Advanced Learning';
      default:
        return 'By Sagar Raval';
    }
  };

  return (
    <View style={[styles.header, activeTab === 'Advance' ? styles.advanceHeader : {}]}>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={activeTab === 'Advance' ? styles.advanceLogo : styles.logo}
      />
      <View style={styles.textContainer}>
        <Text style={activeTab === 'Advance' ? styles.advanceTitle : styles.headerTitle}>
          {getHeaderTitle()}
        </Text>
        <Text style={activeTab === 'Advance' ? styles.advanceSubtitle : styles.headerSubtitle}>
          {getHeaderSubtitle()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#61dafb',
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#20232a',
  },
  advanceHeader: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  advanceLogo: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  textContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#20232a',
  },
  advanceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#20232a',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#20232a',
    marginTop: 5,
  },
  advanceSubtitle: {
    fontSize: 12,
    color: '#20232a',
    marginTop: 2,
  },
});

export default Header;
