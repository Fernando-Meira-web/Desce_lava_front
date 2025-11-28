import React, { useState } from "react";
import { TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function NovaSenha() {
  const { token } = useLocalSearchParams();
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");

  async function salvarSenha() {
    if (senha !== confirmar) {
      Alert.alert("Erro", "As senhas não coincidem!");
      return;
    }

    try {
      const res = await fetch("http://192.168.1.223:4000/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, novaSenha: senha }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Erro", data.message || "Não foi possível redefinir.");
        return;
      }

      Alert.alert("Sucesso!", "Sua senha foi atualizada.");
      router.replace("/login");
    } catch (e) {
      Alert.alert("Erro", "Falha ao conectar ao servidor.");
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Criar nova senha</ThemedText>

      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Nova senha"
        value={senha}
        onChangeText={setSenha}
      />

      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Confirmar senha"
        value={confirmar}
        onChangeText={setConfirmar}
      />

      <TouchableOpacity style={styles.btn} onPress={salvarSenha}>
        <ThemedText style={styles.btnText}>Salvar</ThemedText>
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
  },
  btn: {
    backgroundColor: "#2ea9e1",
    padding: 15,
    borderRadius: 12,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 },
});