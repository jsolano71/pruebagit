import { View, Text } from "react-native";

export default function ExpenseItem({ title, amount }: any) {
  return (
    <View style={{ padding: 10 }}>
      <Text>{title} - ${amount}</Text>
    </View>
  );
}
