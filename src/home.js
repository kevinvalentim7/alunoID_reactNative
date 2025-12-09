import { Text, Image, ScrollView, StyleSheet, View, TextInput, TouchableOpacity } from "react-native";
import Logo from "../assets/img/alunoIDLogo.png";
import { useState } from "react";

const useState = {password, setPassword}

export const Home = () => {
  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.Logo} />
      <TextInput style={styles.input} placeholder="Coloque aqui o seu RA">
      </TextInput>
      <TextInput style={styles.input} placeholder="Coloque sua senha">
      </TextInput>
      <TouchableOpacity style={styles.botaoLogar}>
        <Text style={styles.textoBotao}>
          Logar             
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.botaoEsquecido}>
        <Text style={styles.textoEsquecido}>
          Esqueci minha senha
         </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.textoDecorado}>
          Privacidade de dados-LGPD
        </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.textoDecorado}>
          Preciso de ajuda?
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
  },
  Logo: {
    height: 80,
    width: "100%",
    top: 100,
    marginBottom: 150,
    width: 10,
    height: 20
  },
  input: {
    marginTop: 25,
    backgroundColor: '#FFF',
    width: '90%',
    height: 70, 
    borderColor: '#c1c0c0ff', 
    borderWidth: 1, 
    borderRadius: 8,
    padding: 3,
    fontSize: 25,
  },
  botaoLogar:{
    backgroundColor: "cyan",
    width: "90%",
    borderRadius: 8,
    padding: 15,
    marginTop: 30,
  },
  textoBotao:{
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  botaoEsquecido:{
    backgroundColor: "transparent",
    width: "90%",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#c1c0c0ff",
    padding: 15,
    marginTop: 15
   },
  textoEsquecido:{
    fontSize: 20,
    color: '#000',
    textAlign: 'center',
    fontWeight: "bold", 
  },
  textoDecorado:{
    fontSize: 20,
    marginTop: 30,
    textDecorationLine: 'underline',
    marginBottom: 3
  }
});