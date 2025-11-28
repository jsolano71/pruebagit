import { View, Text, Button } from "react-native";
import { useRoute } from "@react-navigation/native";
import { categories } from "../data/categories";
import { expenses } from "../data/expenses";

export default function CategoryDetailScreen({ navigation }: any) {
  const route = useRoute<any>();
  const { categoryId } = route.params;

  const categoria = categories.find((c) => c.id === categoryId);
  const gastos = expenses.filter((g) => g.categoryId === categoryId);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>
        {categoria?.nombre}
      </Text>

      <Button
        title="Registrar Gasto"
        onPress={() => navigation.navigate("AddExpense", { categoryId })}
      />

      {gastos.length === 0 ? (
        <Text style={{ marginTop: 20 }}>No hay gastos registrados.</Text>
      ) : (
        gastos.map((item) => (
          <Text key={item.id} style={{ marginTop: 10 }}>
            {item.titulo} — ${item.monto}
          </Text>
        ))
      )}
    </View>
  );
}
