import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { readItems, deleteItem, Item } from '../services/firestoreService';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../App';
import CustomAlert from '../components/CustomAlert';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'HomeScreen'>;

const HomeScreen: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { theme } = useTheme();
  const [alertVisible, setAlertVisible] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null);

  useEffect(() => {
    const unsubscribe = readItems((fetchedItems) => {
      setItems(fetchedItems);
    });
    return unsubscribe;
  }, []);

  const isExpiringSoon = (expiryDate: Date) => {
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return expiryDate <= sevenDaysFromNow;
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, Item[]>);

  const handleDelete = (item: Item) => {
    setItemToDelete(item);
    setAlertVisible(true);
  };

  const confirmDelete = async () => {
    if (itemToDelete) {
      try {
        await deleteItem(itemToDelete.id!);
        setAlertVisible(false);
        setItemToDelete(null);
      } catch (error: any) {
        Alert.alert('Error', error.message);
        setAlertVisible(false);
        setItemToDelete(null);
      }
    }
  };

  const cancelDelete = () => {
    setAlertVisible(false);
    setItemToDelete(null);
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        style={[
          styles.item,
          { backgroundColor: isExpiringSoon(item.expiryDate) ? theme.highlightColor : theme.inputBackground },
        ]}
        onPress={() => navigation.navigate('AddItemScreen', { item: item })}
      >
        <Text style={[styles.itemText, { color: theme.textColor }]}>{item.name}</Text>
        <Text style={[styles.itemText, { color: theme.textColor }]}>Quantity: {item.quantity}</Text>
        <Text style={[styles.itemText, { color: theme.textColor }]}>Expiry: {item.expiryDate.toDateString()}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.deleteButton, { backgroundColor: '#ff4444' }]}
        onPress={() => handleDelete(item)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <Text style={[styles.title, { color: theme.textColor }]}>Home</Text>
      <Button title="Add Item" onPress={() => navigation.navigate('AddItemScreen' as any)} color={theme.buttonColor} />
      <Button title="Reports" onPress={() => navigation.navigate('ReportsScreen' as any)} color={theme.buttonColor} />
      <Button title="Profile" onPress={() => navigation.navigate('ProfileScreen' as any)} color={theme.buttonColor} />
      {Object.keys(groupedItems).map((category) => (
        <View key={category}>
          <Text style={[styles.categoryTitle, { color: theme.textColor }]}>{category.toUpperCase()}</Text>
          <FlatList
            data={groupedItems[category]}
            renderItem={renderItem}
            keyExtractor={(item) => item.id!}
          />
        </View>
      ))}
      <CustomAlert
        visible={alertVisible}
        title="Delete Item"
        message={itemToDelete ? `Are you sure you want to delete ${itemToDelete.name}?` : ''}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
        cancelText="Cancel"
        confirmText="Delete"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  itemContainer: {
    marginBottom: 10,
  },
  item: {
    padding: 10,
    borderRadius: 5,
  },
  itemText: {
    fontSize: 16,
  },
  deleteButton: {
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  deleteButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default HomeScreen;
