import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveSelectedUnit(unit: any) {
  await AsyncStorage.setItem('@selectedUnit', JSON.stringify(unit));
}

export async function loadSelectedUnit() {
  const data = await AsyncStorage.getItem('@selectedUnit');
  return data ? JSON.parse(data) : null;
}

export async function clearSelectedUnit() {
  await AsyncStorage.removeItem('@selectedUnit');
}
