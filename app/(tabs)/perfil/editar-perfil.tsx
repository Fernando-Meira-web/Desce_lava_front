import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import Header from "../../header";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function EditarPerfil() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const saved = await AsyncStorage.getItem("user");
      if (saved) {
        const u = JSON.parse(saved);
        setNome(u.nome);
        setEmail(u.email);
      }
    }
    loadUser();
  }, []);

  async function salvarAlteracoes() {
    if (!nome.trim() || !email.trim()) {
      return Alert.alert("Erro", "Preencha todos os campos.");
    }

    setLoading(true);

    try {
      const token = await AsyncStorage.getItem("token");

      const response = await fetch("http://192.168.1.223:4000/update-user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ nome, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert("Erro", data.message || "Não foi possível atualizar.");
        setLoading(false);
        return;
      }

      await AsyncStorage.setItem(
        "user",
        JSON.stringify({ nome, email, id: data.userId })
      );

      Alert.alert("Sucesso", "Perfil atualizado com sucesso!");
      router.back();
    } catch (error) {
      Alert.alert("Erro", "Falha ao conectar ao servidor.");
    }

    setLoading(false);
  }

  return (
    <View style={styles.safeArea}>
      <Header useCustomLogo={true} />

      <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>Editar Perfil</ThemedText>

        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Nome"
          placeholderTextColor="#777"
        />

        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#777"
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={salvarAlteracoes}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <ThemedText style={styles.saveText}>
              Salvar Alterações
            </ThemedText>
          )}
        </TouchableOpacity>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  saveButton: {
    backgroundColor: "#2196f3",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  saveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
