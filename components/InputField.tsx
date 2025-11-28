// components/InputField.tsx
import React from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";

export default function InputField(props: TextInputProps) {
  return <TextInput style={styles.input} placeholderTextColor="#666" {...props} />;
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 16,
    color: "#111",
  },
});
