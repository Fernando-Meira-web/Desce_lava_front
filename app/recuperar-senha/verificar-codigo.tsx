import React, { useState } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function VerificarCodigo() {
  const { email } = useLocalSearchParams();
  const [codigo, setCodigo] = useState("");

  async function validarCodigo() {
    try {
      const res = await fetch("http://192.168.1.223:4000/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, codigo }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Código incorreto.");
        return;
      }

      router.push({
        pathname: "/recuperar-senha/nova-senha",
        params: { email },
      });
    } catch (e) {
      alert("Erro ao conectar ao servidor.");
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Verificar código</ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Digite o código"
        keyboardType="numeric"
        maxLength={6}
        value={codigo}
        onChangeText={setCodigo}
      />

      <TouchableOpacity style={styles.btn} onPress={validarCodigo}>
        <ThemedText style={styles.btnText}>Continuar</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 25, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    textAlign: "center",
    fontSize: 22,
    letterSpacing: 6,
  },
  btn: {
    backgroundColor: "#2ea9e1",
    padding: 15,
    borderRadius: 12,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 },
});