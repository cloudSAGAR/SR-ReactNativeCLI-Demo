import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const staticData = [
    { id: '1', name: 'Apple', category: 'Fruit', color: 'Red' },
    { id: '2', name: 'Banana', category: 'Fruit', color: 'Yellow' },
    { id: '3', name: 'Carrot', category: 'Vegetable', color: 'Orange' },
    { id: '4', name: 'Broccoli', category: 'Vegetable', color: 'Green' },
    { id: '5', name: 'Grapes', category: 'Fruit', color: 'Purple' },
    { id: '6', name: 'Tomato', category: 'Vegetable', color: 'Red' },
    { id: '7', name: 'Orange', category: 'Fruit', color: 'Orange' },
    { id: '8', name: 'Spinach', category: 'Vegetable', color: 'Green' },
    { id: '9', name: 'Strawberry', category: 'Fruit', color: 'Red' },
    { id: '10', name: 'Cucumber', category: 'Vegetable', color: 'Green' },
  ];

  const filteredData = staticData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.color.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <Text style={styles.sectionTitle}>Search & Filter Demo</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, category, or color..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Text style={styles.resultCount}>
          {filteredData.length} of {staticData.length} items
        </Text>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.name}</Text>
              <View
                style={[
                  styles.colorBadge,
                  { backgroundColor: item.color.toLowerCase() },
                ]}
              />
            </View>
            <View style={styles.itemDetails}>
              <Text style={styles.itemCategory}>
                Category: {item.category}
              </Text>
              <Text style={styles.itemColor}>Color: {item.color}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyList}>
            <Text style={styles.emptyListText}>No items found</Text>
            <Text style={styles.emptyListSubtext}>
              Try a different search term
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#20232a',
    marginBottom: 15,
  },
  searchInput: {
    borderWidth: 2,
    borderColor: '#61dafb',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    marginBottom: 10,
  },
  resultCount: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 5,
  },
  listContent: {
    padding: 15,
  },
  listItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#61dafb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20232a',
  },
  colorBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  itemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemCategory: {
    fontSize: 14,
    color: '#666',
  },
  itemColor: {
    fontSize: 14,
    color: '#666',
  },
  emptyList: {
    padding: 40,
    alignItems: 'center',
  },
  emptyListText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 5,
  },
  emptyListSubtext: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default SearchScreen;
