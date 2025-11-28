import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { saveSelectedUnit } from "../_utils/useSelectedUnit";
import { router } from "expo-router";

export default function SelecionarUnidade() {
  const [unidades, setUnidades] = useState([]);
  const [unidade, setUnidade] = useState(null);
  const [openUnidade, setOpenUnidade] = useState(false);

  useEffect(() => {
    carregarUnidades();
  }, []);

  async function carregarUnidades() {
    try {
      const res = await fetch("http://192.168.1.24:4000/sislav/unidades");
      const json = await res.json();

      console.log("UNIDADES:", json);

      if (!json.unidades) return;

      setUnidades(
        json.unidades.map((u) => ({
          label: `${u.name} (${u.cidade || "Cidade desconhecida"})`,
          value: u.id,
          raw: u,
        }))
      );
    } catch (err) {
      console.log("Erro ao carregar unidades:", err);
    }
  }

  async function salvar() {
    if (!unidade) return;

    const selecionada = unidades.find((u) => u.value === unidade);

    await saveSelectedUnit(selecionada.raw);

    router.replace("/(tabs)/maquinas");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Selecione sua Unidade</Text>

      <DropDownPicker
        open={openUnidade}
        value={unidade}
        items={unidades}
        setOpen={setOpenUnidade}
        setValue={setUnidade}
        placeholder="Selecione a Unidade"
        style={styles.input}
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTxt}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 22, backgroundColor: "#fff" },
  titulo: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },
  input: { marginBottom: 20 },
  botao: {
    marginTop: 30,
    backgroundColor: "#1A1AFF",
    padding: 16,
    borderRadius: 8,
  },
  botaoTxt: {
    textAlign: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
