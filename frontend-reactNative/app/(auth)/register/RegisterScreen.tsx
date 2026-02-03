import ChevronLeftIcon from "@/assets/svgs/chevron-left.svg";
import EmailIcon from "@/assets/svgs/emailIcon.svg";
import MobileIcon from "@/assets/svgs/mobile.svg";
import PasswordIcon from "@/assets/svgs/passwordIcon.svg";
import PasswordIconOpen from "@/assets/svgs/passwordIconOpen.svg";
import UserIcon from "@/assets/svgs/userIcon.svg";
import DefaultTextInput from "@/components/default-text-input";
import RoundedButton from "@/components/rounded-button";
import { container } from "@/di/container";
import emailValidator from "@/utils/emailvalidator";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RegisterViewModel } from "./RegisterViewModel";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const registerViewModel: RegisterViewModel =
    container.resolve("registerViewModel");

  const handleRegister = async () => {
    if (name === "") {
      Alert.alert("el nombre no puede estar vacio");
      return;
    }
    if (lastName === "") {
      Alert.alert("el apellido no puede estar vacio");
      return;
    }
    if (email === "") {
      Alert.alert("el email no puede estar vacio");
      return;
    }
    if (phone === "") {
      Alert.alert("el telefono no puede estar vacio");
      return;
    }
    if (password === "") {
      Alert.alert("la contraseña no puede estar vacia");
      return;
    }
    if (confirmPassword === "") {
      Alert.alert("la confirmacion de la contraseña no puede estar vacia");
      return;
    }

    if (!emailValidator(email)) {
      Alert.alert("Por favor, ingrese un correo electrónico válido.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("las contraseñas no coinciden");
      return;
    }

    const response = await registerViewModel.register({
      name: name,
      lastname: lastName,
      email: email,
      phone: phone,
      password: password,
    });

    console.log("Respuesta :", response);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Image source={require("@/assets/images/register-bg.jpeg")} />

          <View style={styles.form}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButtonContainer}
            >
              <ChevronLeftIcon
                width={40}
                height={40}
                style={styles.backButton}
              />
            </TouchableOpacity>

            <UserIcon width={80} height={80} style={styles.icon} />
            <Text style={styles.registerText}>Register</Text>

            <DefaultTextInput
              icon={UserIcon}
              placeholder="Nombre"
              value={name}
              onChangeText={setName}
            />

            <DefaultTextInput
              placeholder="Apellido"
              icon={UserIcon}
              value={lastName}
              onChangeText={setLastName}
            />
            <DefaultTextInput
              placeholder="Email"
              icon={EmailIcon}
              value={email}
              onChangeText={setEmail}
            />

            <DefaultTextInput
              placeholder="Telefono"
              icon={MobileIcon}
              value={phone}
              onChangeText={setPhone}
            />
            <DefaultTextInput
              placeholder="Contraseña"
              icon={PasswordIcon}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
            />
            <DefaultTextInput
              placeholder="Confirmar contraseña"
              icon={PasswordIconOpen}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={true}
            />
            <RoundedButton
              text="REGISTRARSE"
              onPress={handleRegister}
              backgroundColor="#000"
              textColor="#fff"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  bgImage: {
    width: "100%",
    height: "100%",
  },
  form: {
    width: "80%",
    height: "70%",
    position: "absolute",
    backgroundColor: "rgba(53, 53, 53, 0.5)",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  icon: {
    color: "#fff",
    height: 150,
    width: 150,
  },
  registerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  backButtonContainer: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 10,
    padding: 10,
  },
  backButton: {
    color: "#fff",
    width: 30,
    height: 30,
  },
});
