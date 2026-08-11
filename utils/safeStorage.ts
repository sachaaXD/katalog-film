import AsyncStorage from "@react-native-async-storage/async-storage";

// Fallback in-memory storage untuk ketika AsyncStorage tidak tersedia
const memoryStorage: Record<string, string> = {};

export const safeStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (error) {
      console.log(`Storage error reading ${key}, using memory fallback:`, error);
      return memoryStorage[key] || null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.log(`Storage error writing ${key}, using memory fallback:`, error);
      memoryStorage[key] = value;
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.log(`Storage error removing ${key}, using memory fallback:`, error);
      delete memoryStorage[key];
    }
  },

  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.log("Storage error clearing, using memory fallback:", error);
      Object.keys(memoryStorage).forEach((key) => delete memoryStorage[key]);
    }
  },
};
