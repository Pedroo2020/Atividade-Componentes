import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { useState } from "react";
import Titulo from './components/Titulo';
import Botao from "./components/Botao";

export default function App() {
  const [numero1 , setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState(null);

  // isso foi feito pelo chat
  function validarNumero(text) {
    const regex = /^-?[0-9]*\.?[0-9]*$/;
    return regex.test(text);
  }

  function handleNumero1(text) {
    if (validarNumero(text)) {
      setNumero1(text);
    }
  }

  function handleNumero2(text) {
    if (validarNumero(text)) {
      setNumero2(text);
    }
  }

  // Daqui pra baixo nao foi feito pelo chat
  function adicao() {
    setResultado(parseFloat(numero1) + parseFloat(numero2));
  }

  function subtracao() {
    setResultado(parseFloat(numero1) - parseFloat(numero2));
  }

  function multiplicacao() {
    setResultado(parseFloat(numero1) * parseFloat(numero2));
  }

  function divisao() {
    if (parseFloat(numero2) === 0) {
      setResultado("Você não pode dividir um número por 0");
    } else {
      setResultado(parseFloat(numero1) / parseFloat(numero2));
    }
  }

  function apagarNumeros() {
    setNumero1("");
    setNumero2("");
    setResultado(null);
  }

  return (
    <View style={styles.container}>
      <Titulo></Titulo>

      <TextInput style={styles.input} placeholder={"Digite o primeiro número"} keyboardType="numeric" value={numero1} onChangeText={handleNumero1}></TextInput>

      <TextInput style={styles.input} placeholder={"Digite o segundo número"} keyboardType="numeric" value={numero2} onChangeText={handleNumero2}></TextInput>

      <View style={styles.operacoes}>
        <Botao texto={"+"} acao={adicao}></Botao>
        <Botao texto={"-"} acao={subtracao}></Botao>
        <Botao texto={"×"} acao={multiplicacao}></Botao>
        <Botao texto={"÷"} acao={divisao}></Botao>
      </View>

      <Text style={styles.resultado}>
        Resultado: {resultado !== null ? resultado : "..."}
      </Text>

      <View style={styles.delete}>
        <Button title={"Apagar"} color="red" onPress={apagarNumeros}></Button>
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 8,
    width: "90%",
    borderRadius: 8,
    fontSize: 14,
    textAlign: "center"
  },
  operacoes: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    width: "60%",
  },
  resultado: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 25,
    textAlign: "center"
  },
  delete: {
    marginTop: 20,
  }
});