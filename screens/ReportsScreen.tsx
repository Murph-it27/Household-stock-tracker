import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { readItems, Item } from '../services/firestoreService';
import { useTheme } from '../contexts/ThemeContext';

type RootStackParamList = {
  SplashScreen: undefined;
  LoginScreen: undefined;
  SignupScreen: undefined;
  ForgotPasswordScreen: undefined;
  HomeScreen: undefined;
  AddItemScreen: { item?: Item };
  ReportsScreen: undefined;
  ProfileScreen: undefined;
};

type ReportsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ReportsScreen'>;

const ReportsScreen: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const navigation = useNavigation<ReportsScreenNavigationProp>();
  const { theme } = useTheme();

  useEffect(() => {
    const unsubscribe = readItems((fetchedItems) => {
      setItems(fetchedItems);
    });
    return unsubscribe;
  }, []);

  const totalItems = items.length;
  const expiringSoon = items.filter((item) => {
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return item.expiryDate <= sevenDaysFromNow;
  }).length;
  const groceriesCount = items.filter((item) => item.category === 'grocery').length;
  const cleaningCount = items.filter((item) => item.category === 'cleaning').length;

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <Text style={[styles.title, { color: theme.textColor }]}>Reports</Text>
      <View style={styles.reportItem}>
        <Text style={[styles.reportText, { color: theme.textColor }]}>Total Items: {totalItems}</Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={[styles.reportText, { color: theme.textColor }]}>Items Expiring Soon: {expiringSoon}</Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={[styles.reportText, { color: theme.textColor }]}>Groceries: {groceriesCount}</Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={[styles.reportText, { color: theme.textColor }]}>Cleaning: {cleaningCount}</Text>
      </View>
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
  reportItem: {
    marginBottom: 10,
  },
  reportText: {
    fontSize: 18,
  },
});

export default ReportsScreen;
