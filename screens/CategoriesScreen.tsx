import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, Button } from "react-native";
import { categories } from "../data/categories";
import { expenses } from "../data/expenses";
import BotonVolverMenu from "../components/BotonVolverMenu";

export default function CategoriesScreen({ navigation, route }: any) {
  const [categoryList, setCategoryList] = useState(categories);
  const [expenseList, setExpenseList] = useState(expenses);

  
  useEffect(() => {
    setExpenseList([...expenses]);
  }, [route]);

  const renderItem = ({ item }: any) => {
   
    const total = expenseList
      .filter((e) => e.categoryId === item.id)
      .reduce((sum, e) => sum + e.monto, 0);

    return (
      <TouchableOpacity
        style={{ padding: 10, borderBottomWidth: 1 }}
        onPress={() => navigation.navigate("AddExpense", { categoryId: item.id })}
      >
        <Text style={{ fontSize: 18 }}>{item.nombre}</Text>
        <Text>Total gastado: ${total}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={categoryList}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      <View style={{ marginVertical: 10 }}>
        <Button
          title="Agregar categoría"
          onPress={() => navigation.navigate("AddCategory")}
        />
      </View>

      {/* Botón para volver al menú */}
      <View style={{ marginTop: 20 }}>
        <BotonVolverMenu />
      </View>
    </View>
  );
}
