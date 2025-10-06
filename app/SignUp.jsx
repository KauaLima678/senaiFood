import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from "react-native";
import Logo from "../assets/SENAI.png";
import { useState } from "react";
import { useRouter, Link } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import Google from "../assets/google.png";
import Facebook from "../assets/facebook.png";

const EMAIL_DEMO = "kaua@gmail.com";
const USUARIO_DEMO = "kaua_lima26";
const SENHA_DEMO = "123456";
const NOME_DEMO = "Kaua Lima";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [user, setUser] = useState("");
  const [name, setName] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);
  const [messageErro, setMessageErro] = useState("");
  const [show, setShow] = useState(false);

  const router = useRouter();

  const valid = email.trim().length > 0 && user.trim().length > 0 && name.length >= 0 && senha.length >= 6;

  const tryLogin = () => {
    if (!valid) {
      setMessageErro("Todos os campos precisam ser preenchidos");
      setErro(true);
    }

    if (email.trim() === EMAIL_DEMO && name === NOME_DEMO && user === USUARIO_DEMO && senha === SENHA_DEMO) {
      router.push("/signUp");
    } else {
      setMessageErro("Algo deu errado, tente novamente");
      setErro(true);
      setEmail("");
      setSenha("");
    }
  };

  return (
    <View style={styles.container}>
        <View style={styles.shape}></View>
      <View style={styles.hero}>
        <Image style={styles.image} source={Logo} />
      </View>
      <View style={styles.welcome}>
        <Text style={styles.title}>Bem vindo(a)!</Text>
        <Text style={styles.subTitle}>
          Cadastre-se e conheça o melhor sistema de delivery do brasil
        </Text>
      </View>
      <View style={styles.inputContainer}>
         {erro && (
            <Text style={styles.erroMessage}>{messageErro}</Text>
          )}
        <View style={styles.inputArea}>
            <TextInput
            autoCapitalize="none"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (erro) setErro(false); 
            }}
            autoCorrect={false}
            returnType="next"
            placeholder="Digite seu nome completo"
            style={erro ? styles.inputError : styles.input}
          />

          <TextInput
            autoCapitalize="none"
            value={user}
            onChangeText={(text) => {
              setUser(text);
              if (erro) setErro(false); 
            }}
            autoCorrect={false}
            returnType="next"
            placeholder="Digite seu nome de usuário"
            style={erro ? styles.inputError : styles.input}
          />

          <TextInput
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (erro) setErro(false); 
            }}
            autoCorrect={false}
            returnType="next"
            placeholder="Digite seu email"
            style={erro ? styles.inputError : styles.input}
          />
          <View style={styles.passwordInput}>
            <TextInput
              autoCapitalize="none"
              value={senha}
              onChangeText={(text) => {
                setSenha(text);
                if (erro) setErro(false); 
              }}
              autoCorrect={false}
              textContentType="password"
              secureTextEntry={!show}
              returnType="next"
              placeholder="Digite seu email"
              style={erro ? styles.inputError : styles.input}
            />
            <TouchableOpacity
              style={styles.showButton}
              onPress={() => setShow(!show)}
            >
              <AntDesign
                name={show ? "eye" : "eye-invisible"}
                size={24}
                color="black"
                style={styles.eye}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.botaoArea}>
          <TouchableOpacity
            style={[styles.botao, !valid && styles.botaoDisable]}
            disabled={!valid}
            onPress={tryLogin}
          >
            <Text style={styles.textButton}>Entrar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.separatorContainer}>
          <View style={styles.separator}>
            <View style={styles.line}></View>
            <Text style={styles.or}>Ou</Text>
            <View style={styles.line}></View>
          </View>

          <View style={styles.socials}>
            <TouchableOpacity style={styles.circle}>
              <Image source={Google} style={styles.socialIcon} />
              <Text style={styles.textSocial}>Entrar com Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.circle}>
              <Image style={styles.socialIcon} source={Facebook} />
              <Text style={styles.textSocial}>Entrar com Facebook</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.signUpArea}>
          <Text>Já possui conta?</Text>
          <TouchableOpacity>
            <Link href="/Login" style={styles.signUp}>
              <Text style={styles.link}>Fazer Login</Text>
            </Link>
          </TouchableOpacity>
        </View>
      </View>
      {/* <Modal
        transparent
        visible={erro}
        animationType="fade"
        onRequestClose={() => setErro(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.cardModal}>
            <Text style={styles.Alert}>Ops!</Text>
            <Text style={styles.erroMessage}>{messageErro}</Text>

            <TouchableOpacity
              style={styles.tryButton}
              onPress={() => setErro(false)}
            >
              <Text style={styles.try}>Tente novamente</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal> */}
    </View>
  );
}

const BORDA = "#353535ff";
const TEXTO = "#919191ff";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },

  image: {
    width: 200,
    height: 200,
    marginBottom: -30,
    marginTop: 20,
  },

  welcome: {
    alignItems: "center",
    gap: 10,
    marginBottom: 40,
  },

  title: {
    fontWeight: "bold",
    fontSize: 26,
    color: "red",
  },

  subTitle: {
    color: TEXTO,
    fontSize: 18,
    textAlign: 'center'
  },

  inputContainer: {
    width: "100%",
    alignItems: "center",
    gap: 50,
  },

  inputArea: {
    alignItems: "center",
    gap: 30,
    width: "100%",
  },

  input: {
    paddingHorizontal: 10,
    height: 50,
    borderRadius: 5,
    width: "80%",
    borderColor: BORDA,
    borderWidth: 1,
  },

  inputError: {
    borderColor: "red",
    paddingHorizontal: 10,
    height: 50,
    borderRadius: 5,
    width: "80%",
    borderWidth: 1,
  },

  passwordInput: {
    width: "100%",
    alignItems: "center",
    position: "relative",
  },

  showButton: {
    position: "absolute",
    right: 60,
    top: 13,
  },

  forgetCont: {
    position: "absolute",
    top: 55,
    right: 40,
  },

  forget: {
    color: "black",
  },

  botaoArea: {
    width: "80%",
  },

  botao: {
    backgroundColor: "red",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 6,
  },

  botaoDisable: {
    opacity: 0.5,
  },

  textButton: {
    color: "#fff",
    fontWeight: "bold",
  },

  separatorContainer: {
    alignItems: "center",
    width: "80%",
    gap: 30,
    marginTop: -20,
    display: 'none'
  },

  separator: {
    flexDirection: "row",
    alignItems: "center",
  },

  line: {
    backgroundColor: BORDA,
    width: "43%",
    height: 1,
  },

  or: {
    color: TEXTO,
    marginHorizontal: 10,
    fontSize: 16,
  },

  socials: {
    alignItems: "center",
    width: "100%",
    gap: 20,
  },

  circle: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: BORDA,
    width: "100%",
    borderRadius: 30,
    paddingHorizontal: 10,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },

  socialIcon: {
    width: 30,
    height: 30,
    marginRight: 20,
  },

  textSocial: {
    fontWeight: 600,
  },

  signUpArea: {
    alignItems: "center",
  },

  signUp: {
    color: "red",
    fontWeight: 'bold'
  },

  shape: {
    backgroundColor: 'red',
    width: '200%',
    height: '30%',
    position: 'absolute',
    borderRadius: '50%',
    bottom: '-20%',
  },

  // Modal

  overlay: {
    backgroundColor: "#00000080",
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  cardModal: {
    justifyContent: "center",
    borderRadius: 10,
    gap: 20,
    backgroundColor: "#fff",
    width: "80%",
    height: "20%",
    alignItems: "center",
  },

  Alert: {
    fontWeight: "bold",
    fontSize: 20,
  },

  erroMessage: {
    fontSize: 16,
    color: 'red',
    marginBottom: -30,
  },

  tryButton: {
    width: "80%",
    alignItems: "center",
    borderColor: BORDA,
    bottom: 0,
    height: 40,
    backgroundColor: "#ebebebff",
    justifyContent: "center",
    borderRadius: 5,
  },

  try: {
    fontSize: 18,
  },
});
