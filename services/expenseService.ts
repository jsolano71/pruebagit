// services/expenseService.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Expense } from "../types";

const STORAGE_KEY = "aalisa_expenses_v1";

const expenseService = {
  async getAll(): Promise<Expense[]> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as Expense[];
    } catch (error) {
      console.error("expenseService.getAll:", error);
      return [];
    }
  },

  async saveAll(expenses: Expense[]) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error("expenseService.saveAll:", error);
    }
  },

  async add(expense: Expense) {
    const list = await expenseService.getAll();
    list.unshift(expense); 
    await expenseService.saveAll(list);
  },

  async remove(id: string) {
    const list = await expenseService.getAll();
    const filtered = list.filter((e) => e.id !== id);
    await expenseService.saveAll(filtered);
  },
};

export default expenseService;
