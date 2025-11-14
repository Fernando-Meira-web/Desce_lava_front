import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import Header from "../../header";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function PerfilScreen() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const saved = await AsyncStorage.getItem("user");
      if (saved) {
        setUser(JSON.parse(saved));
      }
    }
    load();
  }, []);

  async function logout() {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    router.replace("/login");
  }

  return (
    <View style={styles.safeArea}>
      <Header useCustomLogo={true} />

      <ThemedView style={styles.container}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: "https://i.postimg.cc/TwY5ZfZL/user-Icon.png" }}
            style={styles.avatar}
          />
        </View>

        {/* Nome + Email */}
        {user && (
          <View style={styles.infoContainer}>
            <ThemedText style={styles.name}>{user.nome}</ThemedText>
            <ThemedText style={styles.email}>{user.email}</ThemedText>
          </View>
        )}

        {/* Card */}
        <View style={styles.card}>
          <ThemedText style={styles.cardTitle}>Suas informações</ThemedText>

          <ThemedText style={styles.item}>Nome: {user?.nome}</ThemedText>
          <ThemedText style={styles.item}>Email: {user?.email}</ThemedText>
          <ThemedText style={styles.item}>Conta: Ativa ✔</ThemedText>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push("/perfil/editar-perfil")}
          >
            <ThemedText style={styles.editText}>Editar Perfil</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <ThemedText style={styles.logoutText}>Sair da conta</ThemedText>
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
    flex: 1,
    padding: 25,
    alignItems: "center",
  },
  avatarContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#2ea9e1",
  },
  infoContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
  },
  email: {
    fontSize: 16,
    opacity: 0.7,
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1e293b",
  },
  item: {
    fontSize: 16,
    marginVertical: 4,
    color: "#334155",
  },
  editButton: {
    backgroundColor: "#2ea9e1",
    padding: 12,
    borderRadius: 10,
    marginTop: 16,
  },
  editText: {
    fontSize: 16,
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },
  logoutButton: {
    width: "100%",
    backgroundColor: "#e11d48",
    padding: 14,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});