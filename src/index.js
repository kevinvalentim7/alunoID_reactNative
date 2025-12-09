import { Text, Image, ScrollView, View, TouchableOpacity, StyleSheet } from "react-native";
import imagemCarteinha from "../assets/img/RGicon.png";
import imagemCatraca from "../assets/img/catracaIcon_white.png";
import caderno from "../assets/img/caderno.png";

function Containers(props) {
  return (
     <View style={styles.card}>
      <View style={styles.cardContent}>
        <Image source={props.imagem} style={styles.icon} />
        <View>
          <Text style={styles.textTop}>{props.topo}</Text>
          <Text style={styles.textMiddle}>{props.meio}</Text>
        </View>
      </View>

      {props.botao && (
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>{props.botao}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export const Index = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <TouchableOpacity>
         

      </TouchableOpacity>
      <Containers
        imagem={imagemCarteinha}
        topo="Acesse Sua"
        meio="Carteira De Estudante"
        botao="Acessar"
      />

      <Containers
        imagem={imagemCatraca}
        topo="Registro de"
        meio="Entrada e Saída"
        botao="Acessar"
      />

      <Containers
        imagem={caderno}
        topo="Anotações:"
        meio=""
        botao="Adicionar"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
   flex:1,
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },

  card: {
    width: "80%",
    padding: 9,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },

  icon: {
    width: 55,
    height: 55,
    resizeMode: "contain",
  },

  textTop: {
    fontSize: 13,
    color: "#6A6A6A",
  },

  textMiddle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0074D9",
    marginTop: -2,
  },

  button: {
    marginTop: 12,
    backgroundColor: "#22C55E",
    paddingVertical: 8,
    borderRadius: 8,
    width: "40%",
    alignSelf: "flex-start",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
  },
});
