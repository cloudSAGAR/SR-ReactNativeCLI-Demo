import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Modal,
  Alert,
  Dimensions,
  Switch,
  ActivityIndicator,
  RefreshControl,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const AdvancedScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [switchValue, setSwitchValue] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [refreshing, setRefreshing] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [activeSubTab, setActiveSubTab] = useState('UI');

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, []);

  const showAlert = () => {
    Alert.alert(
      'Alert Title',
      'This is an alert message with multiple options!',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => console.log('OK Pressed') },
        { text: 'Learn More', onPress: () => console.log('Learn More Pressed') },
      ],
      { cancelable: false }
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const renderSubTabContent = () => {
    switch (activeSubTab) {
      case 'UI':
        return (
          <>
            {/* Modal Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>1. Modal Component</Text>
              <Text style={styles.helperText}>Modal dialogs for overlays</Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.advancedButton} onPress={() => setModalVisible(true)}>
                  <Text style={styles.buttonText}>Show Modal</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Alert Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>2. Alert Component</Text>
              <Text style={styles.helperText}>Native alert dialogs</Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.advancedButton} onPress={showAlert}>
                  <Text style={styles.buttonText}>Show Alert</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Switch Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>3. Switch Component</Text>
              <Text style={styles.helperText}>Toggle switches: {switchValue ? 'ON' : 'OFF'}</Text>
              <Switch
                value={switchValue}
                onValueChange={setSwitchValue}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={switchValue ? '#f5dd4b' : '#f4f3f4'}
              />
            </View>
          </>
        );
      case 'Input':
        return (
          <>
            {/* Slider Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>4. Slider Component</Text>
              <Text style={styles.helperText}>Value: {Math.round(sliderValue)}</Text>
              <View style={styles.sliderPlaceholder}>
                <Text style={styles.sliderText}>Slider: {Math.round(sliderValue)}%</Text>
              </View>
            </View>

            {/* ActivityIndicator Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>5. ActivityIndicator Component</Text>
              <Text style={styles.helperText}>Loading indicators</Text>
              <ActivityIndicator size="small" color="#61dafb" />
              <ActivityIndicator size="large" color="#6200ee" />
            </View>

            {/* Dimensions Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>6. Dimensions API</Text>
              <Text style={styles.helperText}>Screen dimensions</Text>
              <Text style={styles.dimensionText}>Width: {width}px</Text>
              <Text style={styles.dimensionText}>Height: {height}px</Text>
            </View>
          </>
        );
      case 'Animation':
        return (
          <>
            {/* Animated Fade Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>7. Animated Component (Fade)</Text>
              <Text style={styles.helperText}>Fade-in animation</Text>
              <Animated.View style={[styles.animatedBox, { opacity: fadeAnim }]}>
                <Text style={styles.animatedText}>Fading In...</Text>
              </Animated.View>
            </View>

            {/* PanResponder Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>8. PanResponder (Gesture)</Text>
              <Text style={styles.helperText}>Gesture handling demo (coming soon)</Text>
              <View style={styles.placeholderBox}>
                <Text style={styles.placeholderText}>Gesture Demo</Text>
              </View>
            </View>

            {/* Pull to Refresh Demo */}
            <View style={styles.demoSection}>
              <Text style={styles.label}>9. Pull to Refresh</Text>
              <Text style={styles.helperText}>Pull down to refresh this page</Text>
              <Text style={styles.statusText}>
                Status: {refreshing ? 'Refreshing...' : 'Ready'}
              </Text>
            </View>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Sub-tabs */}
      <View style={styles.subTabBar}>
        {['UI', 'Input', 'Animation'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.subTab,
              activeSubTab === tab && styles.activeSubTab,
            ]}
            onPress={() => setActiveSubTab(tab)}
          >
            <Text
              style={[
                styles.subTabText,
                activeSubTab === tab && styles.activeSubTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {renderSubTabContent()}

        {/* Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Modal Example</Text>
              <Text style={styles.modalText}>
                This is a modal dialog. You can put any content here!
              </Text>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Close Modal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  subTabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 2,
  },
  subTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeSubTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#6200ee',
  },
  subTabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeSubTabText: {
    color: '#6200ee',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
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
  helperText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
  },
  buttonRow: {
    marginTop: 10,
  },
  advancedButton: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sliderPlaceholder: {
    backgroundColor: '#e0e0e0',
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  sliderText: {
    fontSize: 16,
    color: '#333',
  },
  dimensionText: {
    fontSize: 16,
    color: '#333',
    marginVertical: 2,
  },
  animatedBox: {
    backgroundColor: '#61dafb',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  animatedText: {
    fontSize: 16,
    color: '#20232a',
    fontWeight: 'bold',
  },
  draggableBox: {
    backgroundColor: '#ff6b6b',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  dragText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  modalText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: '#6200ee',
    padding: 12,
    borderRadius: 8,
  },
  placeholderBox: {
    backgroundColor: '#e0e0e0',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default AdvancedScreen;
