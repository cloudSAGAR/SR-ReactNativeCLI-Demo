import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';

const BasicScreen = () => {
  const [inputText, setInputText] = useState('');
  const [counter, setCounter] = useState(0);

  const listData = [
    { id: '1', title: 'Item 1: Om' },
    { id: '2', title: 'Item 2: Namah' },
    { id: '3', title: 'Item 3: Shivah' },
    { id: '4', title: 'Item 4: Hari' },
    { id: '5', title: 'Item 5: Ganesha' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* View Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>1. View Component</Text>
        <View style={styles.demoBox}>
          <Text>This is a View - a container component</Text>
        </View>
      </View>

      {/* Text Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>2. Text Label Component</Text>
        <Text style={styles.demoText}>This is regular text</Text>
        <Text style={[styles.demoText, styles.boldText]}>This is bold text</Text>
        <Text style={[styles.demoText, styles.coloredText]}>This is colored text</Text>
      </View>

      {/* Image Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>3. Image Component</Text>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.demoImage}
        />
        <Text style={styles.helperText}>Image from URL</Text>
      </View>

      {/* ScrollView Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>4. ScrollView Component</Text>
        <Text style={styles.helperText}>
          You're already using ScrollView! This whole page scrolls.
        </Text>
        <View style={styles.horizontalScrollContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={true}>
            <View style={[styles.scrollItem, { backgroundColor: '#FF6B6B' }]}>
              <Text style={styles.scrollItemText}>Box 1</Text>
            </View>
            <View style={[styles.scrollItem, { backgroundColor: '#4ECDC4' }]}>
              <Text style={styles.scrollItemText}>Box 2</Text>
            </View>
            <View style={[styles.scrollItem, { backgroundColor: '#45B7D1' }]}>
              <Text style={styles.scrollItemText}>Box 3</Text>
            </View>
            <View style={[styles.scrollItem, { backgroundColor: '#FFA07A' }]}>
              <Text style={styles.scrollItemText}>Box 4</Text>
            </View>
          </ScrollView>
        </View>
        <Text style={styles.helperText}>Scroll horizontally →</Text>
      </View>

      {/* FlatList Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>5. FlatList Component</Text>
        <Text style={styles.helperText}>Efficient list rendering</Text>
        <FlatList
          data={listData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text>{item.title}</Text>
            </View>
          )}
          scrollEnabled={false}
        />
      </View>

      {/* TouchableOpacity Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>6. TouchableOpacity Component</Text>
        <Text style={styles.helperText}>Counter: {counter}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setCounter(counter + 1)}
        >
          <Text style={styles.buttonText}>Press Me! (+1)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={() => setCounter(0)}
        >
          <Text style={styles.buttonText}>Reset Counter</Text>
        </TouchableOpacity>
      </View>

      {/* TextInput Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.label}>7. TextInput Component</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Type something here..."
          value={inputText}
          onChangeText={setInputText}
        />
        <Text style={styles.helperText}>
          You typed: {inputText || '(nothing yet)'}
        </Text>
      </View>

      <View style={styles.endSection}>
        <Text style={styles.endText}>🎉 All basic components covered!</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20
  },
  demoSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  demoBox: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2196f3',
  },
  demoText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  boldText: {
    fontWeight: 'bold',
  },
  coloredText: {
    color: '#6200ee',
    fontSize: 18,
  },
  demoImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginVertical: 10,
  },
  helperText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
  },
  horizontalScrollContainer: {
    marginVertical: 10,
  },
  scrollItem: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 10,
  },
  scrollItemText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listItem: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#6200ee',
  },
  button: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  resetButton: {
    backgroundColor: '#ff5722',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
    marginTop: 10,
  },
  endSection: {
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  endText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
  },
});

export default BasicScreen;
