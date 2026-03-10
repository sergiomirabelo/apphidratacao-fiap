import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
 
export default function HidratacaoApp() {
 
  const [copos, setCopos] = useState(0);
  const [meta, setMeta] = useState(false);
  const [corFundo, setCorFundo] = useState("121212");
 
  useEffect(() => {
    if (copos >= 8) {
      setMeta(true);
      setCorFundo("#0a5a0a");
    } else {
      setMeta(false);
      setCorFundo("#121212");
    }
  }, [copos]);
 
  function adicionarCopo() {
    setCopos(copos + 1);
  }
 
  function resetarDia() {
    setCopos(0);
  }
 
  return (
    <View style={[styles.container, {backgroundColor:corFundo}]}>
 
      <Text style={styles.titulo}>💧 Contador de Hidratação</Text>
 
      <Text style={styles.contador}>{copos} copos</Text>
 
      {meta && (
        <Text style={styles.meta}>🎉 Meta do dia atingida!</Text>
      )}
 
      <TouchableOpacity style={styles.botao} onPress={adicionarCopo}>
        <Text style={styles.textoBotao}>+ Adicionar Copo</Text>
      </TouchableOpacity>
 
      <TouchableOpacity style={styles.botaoReset} onPress={resetarDia}>
        <Text style={styles.textoBotao}>Resetar Dia</Text>
      </TouchableOpacity>
 
      <Text style={styles.emojis}>
        {"🥤".repeat(copos)}
      </Text>
 
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
 
  titulo: {
    fontSize: 28,
    color: "white",
    marginBottom: 20,
    fontWeight: "bold"
  },
 
  contador: {
    fontSize: 40,
    color: "#00d4ff",
    marginBottom: 10
  },
 
  meta: {
    fontSize: 20,
    color: "#00ff88",
    marginBottom: 20
  },
 
  botao: {
    backgroundColor: "#00aaff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
 
  botaoReset: {
    backgroundColor: "#ff4444",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },
 
  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold"
  },
 
  emojis: {
    fontSize: 28
  }
});
