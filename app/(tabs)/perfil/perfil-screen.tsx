import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function PerfilScreen() {
  const [user, setUser] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const stored = await AsyncStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    }
    loadUser();
  }, []);

  return (
    <View style={styles.container}>

      {/* ---------- TOPO COM TÍTULO E 3 PONTINHOS ---------- */}
      <View style={styles.topBar}>
        <Text style={styles.headerTitle}>Perfil</Text>

        <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)}>
          <Text style={styles.dots}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* ---------- MENU DROPDOWN ---------- */}
      {menuVisible && (
        <View style={styles.menuBox}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setMenuVisible(false);
              router.push("/perfil/editar-perfil");
            }}
          >
            <Text style={styles.menuText}>Editar Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={async () => {
              setMenuVisible(false);
              await AsyncStorage.clear();
              router.replace("/login");
            }}
          >
            <Text style={[styles.menuText, { color: "#ff3b30" }]}>
              Sair da conta
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ---------- CAIXA DE INFORMAÇÕES ---------- */}
      <View style={styles.box}>
        <Text style={styles.title}>Suas informações</Text>

        <Text style={styles.label}>Nome:</Text>
        <Text style={styles.value}>{user?.nome ?? "Não encontrado"}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email ?? "Não encontrado"}</Text>

        <Text style={styles.label}>Conta:</Text>
        <Text style={styles.value}>Ativa ✔</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#fff" },

  /* TOPO */
  topBar: {
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: { fontSize: 22, fontWeight: "bold" },

  dots: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: -5,
  },

  /* DROPDOWN */
  menuBox: {
    position: "absolute",
    top: 95,
    right: 20,
    backgroundColor: "#fff",
    width: 180,
    borderRadius: 12,
    paddingVertical: 8,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#eee",
    zIndex: 20,
  },

  menuItem: { paddingVertical: 12, paddingHorizontal: 14 },

  menuText: { fontSize: 16, fontWeight: "500" },

  /* CAIXA DE INFORMAÇÕES */
  box: {
    width: "90%",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 18,
    elevation: 3,
    marginTop: 20,
  },

  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  label: { color: "#666", marginTop: 10 },
  value: { fontSize: 18, fontWeight: "600" },
});