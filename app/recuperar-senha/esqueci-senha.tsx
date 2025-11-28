import React, { useState } from "react";
import { TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { router } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");

  async function enviarCodigo() {
    if (!email.trim()) {
      Alert.alert("Erro", "Digite seu e-mail.");
      return;
    }

    try {
      const res = await fetch("http://192.168.1.223:4000/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Erro", data.message || "Erro ao enviar link.");
        return;
      }

      Alert.alert(
        "Verifique seu e-mail",
        "Enviamos um link para redefinir sua senha."
      );

      router.back();
    } catch (e) {
      Alert.alert("Erro", "Falha ao conectar ao servidor.");
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Recuperar senha</ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Seu e-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.btn} onPress={enviarCodigo}>
        <ThemedText style={styles.btnText}>Enviar link de recuperação</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 25, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#2ea9e1",
    padding: 15,
    borderRadius: 12,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 },
});
