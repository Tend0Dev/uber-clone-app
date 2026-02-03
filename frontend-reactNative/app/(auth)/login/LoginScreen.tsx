import EmailIcon from "@/assets/svgs/emailIcon.svg";
import PasswordIcon from "@/assets/svgs/passwordIcon.svg";
import UserIcon from "@/assets/svgs/userIcon.svg";
import DefaultTextInput from "@/components/default-text-input";
import RoundedButton from "@/components/rounded-button";
import { container } from "@/di/container";
import emailValidator from "@/utils/emailvalidator";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const loginViewModel = container.resolve("loginViewModel");

  const handleLogin = async () => {
    if (email === "" || password === "") {
      Alert.alert("Por favor, complete todos los camposs.");
      return;
    }

    if (!emailValidator(email)) {
      Alert.alert("Por favor, ingrese un correo electrónico válido.");
      return;
    }

    const response = await loginViewModel.login(email, password);
    console.log("Respuesta :", response);
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/login.jpeg")}
        style={styles.imageBackground}
      />

      <View style={styles.form}>
        <UserIcon width={80} height={80} style={styles.userIcon} />
        <Text style={styles.loginText}>Login</Text>

        <DefaultTextInput
          placeholder="Correo electrónico"
          onChangeText={setEmail}
          value={email}
          keyboardType="email-address"
          icon={EmailIcon}
        />

        <DefaultTextInput
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          icon={PasswordIcon}
          secureTextEntry={true}
        />

        <RoundedButton
          text="INICIAR SESION"
          onPress={() => {
            handleLogin();
          }}
        />

        <View style={styles.containerDontHaveAccountContainer}>
          <View style={styles.divider} />
          <Text style={styles.dontHaveAccountText}>¿No tienes cuenta?</Text>
          <View style={styles.divider} />
        </View>

        <RoundedButton
          text="REGISTRATE"
          onPress={() => router.push("/(auth)/register/RegisterScreen")}
          backgroundColor="#000"
          textColor="#fff"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
  },
  imageBackground: {
    width: "100%",
    height: "100%",
  },
  form: {
    width: "80%",
    position: "absolute",
    backgroundColor: "rgba(73, 73, 73, 0.5)",
    height: "70%",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  imageUser: {
    width: 150,
    height: 150,
  },
  loginText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },
  userIcon: {
    color: "#fff",
    alignSelf: "center",
  },

  containerDontHaveAccountContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#fff",
    flex: 1,
    marginHorizontal: 10,
  },
  dontHaveAccountText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});
