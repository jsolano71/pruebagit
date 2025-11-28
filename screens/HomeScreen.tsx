import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20, textAlign: "center" }}>
        Bienvenido a tu App de Gastos
      </Text>

      <View style={{ marginBottom: 10 }}>
        <Button
          title="Ver Categorías"
          onPress={() => navigation.navigate("Categories")}
        />
      </View>

      <View style={{ marginBottom: 10 }}>
        <Button
          title="Registrar Gasto"
          onPress={() => navigation.navigate("AddExpense")}
        />
      </View>

      <View style={{ marginBottom: 10 }}>
        <Button
          title="Crear Categoría"
          onPress={() => navigation.navigate("AddCategory")}
        />
      </View>

      <View style={{ marginBottom: 10 }}>
        <Button
          title="Ver Historial de Gastos"
          onPress={() => navigation.navigate("ExpenseHistory")}
        />
      </View>
    </View>
  );
}
