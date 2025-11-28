import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import AddExpenseScreen from "../screens/AddExpenseScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import AddCategoryScreen from "../screens/AddCategoryScreen";
import ExpenseHistoryScreen from "../screens/ExpenseHistoryScreen";
import ExpenseAnalysisScreen from "../screens/ExpenseAnalysisScreen"; 

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Home: undefined;
  AddExpense: undefined;
  Categories: undefined;
  AddCategory: undefined;
  ExpenseHistory: undefined; 
  ExpenseAnalysis: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Analiza el patrón de tus gastos" }}
        />

        <Stack.Screen
          name="AddExpense"
          component={AddExpenseScreen}
          options={{ title: "Añadir gasto" }}
        />

        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
          options={{ title: "Categorías" }}
        />

        <Stack.Screen
          name="AddCategory"
          component={AddCategoryScreen}
          options={{ title: "Crear categoría" }}
        />

        <Stack.Screen
          name="ExpenseHistory"
          component={ExpenseHistoryScreen} 
          options={{ title: "Historial de Gastos" }}
        />

        <Stack.Screen
        name="ExpenseAnalysis"
        component={ExpenseAnalysisScreen}
        options={{ title: "Análisis de Gastos" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
