import { View, Text } from "react-native";

export default function CategoryItem({ name }: any) {
  return (
    <View style={{ padding: 10 }}>
      <Text style={{ fontSize: 18 }}>{name}</Text>
    </View>
  );
}
