import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import { expenses } from "../data/expenses";
import { categories } from "../data/categories";
import BotonVolverMenu from "../components/BotonVolverMenu";

export default function ExpenseAnalysisScreen() {
  const [chartData, setChartData] = useState({
    labels: [] as string[],
    datasets: [{ data: [] as number[] }],
  });

  useEffect(() => {
    const totals: { [key: string]: number } = {};

    categories.forEach((c) => {
      totals[c.nombre] = 0;
    });

    expenses.forEach((e) => {
      const cat = categories.find((c) => c.id === e.categoryId);
      if (cat) totals[cat.nombre] += e.monto;
    });

    setChartData({
      labels: Object.keys(totals),
      datasets: [{ data: Object.values(totals) }],
    });
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 15 }}>
        Análisis de Gastos por Categoría
      </Text>

      <BarChart
  data={chartData}
  width={Dimensions.get("window").width - 40}
  height={300}
  yAxisLabel="$"
  yAxisSuffix="" 
  chartConfig={{
    backgroundColor: "#fff",
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 8,
    },
  }}
  style={{
    marginVertical: 8,
    borderRadius: 8,
  }}
  verticalLabelRotation={30}
/>

      <View style={{ marginTop: 20 }}>
        <BotonVolverMenu />
      </View>
    </ScrollView>
  );
}
