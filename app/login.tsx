import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔥 Import para verificar unidade salva
import { loadSelectedUnit } from "../app/_utils/useSelectedUnit";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleLogin() {
    setErro("");

    if (!email || !senha) {
      setErro("Preencha todos os campos");
      return;
    }

    try {
      // 🔥 IP CORRIGIDO AQUI:
      const response = await fetch("http://192.168.1.24:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.message || "Erro ao entrar");
        return;
      }

      console.log("LOGIN OK:", data);

      // 🔥 SALVAR O USUÁRIO E TOKEN LOCALMENTE
      await AsyncStorage.setItem("user", JSON.stringify(data.user));
      await AsyncStorage.setItem("token", data.token);

      // 🔥 Verificar se já tem unidade salva
      const unidadeSalva = await loadSelectedUnit();

      if (!unidadeSalva) {
        console.log("➡️ Nenhuma unidade salva. Enviando para seleção...");
        router.replace("/selecionar-unidade");
      } else {
        console.log("➡️ Unidade salva encontrada:", unidadeSalva);
        router.replace("/(tabs)/maquinas");
      }

    } catch (error) {
      console.log("ERRO LOGIN:", error);
      setErro("Erro ao conectar ao servidor");
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/1.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Entrar</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        placeholderTextColor="#888"
        value={senha}
        onChangeText={setSenha}
      />

      {erro ? <Text style={styles.error}>{erro}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/cadastro")}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/recuperar-senha/esqueci-senha")}>
        <Text style={[styles.link, { marginTop: 15 }]}>Esqueci minha senha</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 220,
    height: 120,
    marginBottom: 10,
    marginTop: -50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    width: "100%",
    backgroundColor: "#2ea9e1",
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
  link: {
    color: "#007bff",
    textAlign: "center",
    marginTop: 15,
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 8,
    textAlign: "center",
  },
});
