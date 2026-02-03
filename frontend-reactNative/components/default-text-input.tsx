import { KeyboardType, StyleSheet, TextInput, View } from "react-native";

interface Props {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardType;
  icon?: React.FC<any>;
  secureTextEntry?: boolean;
}

export default function DefaultTextInput({
  placeholder,
  value,
  onChangeText,
  keyboardType = "default",
  icon,
  secureTextEntry = false,
}: Props) {
  const Icon = icon;

  return (
    <View style={styles.inputContainer}>
      {Icon && <Icon width={20} height={20} style={styles.iconStyle} />}

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#fff"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    borderBottomColor: "white",
    borderBottomWidth: 1,
    paddingBottom: 5,
    width: "95%",
  },
  iconStyle: {
    color: "#fff",
    marginLeft: 10,
  },
  input: {
    height: 40,
    width: 250,
    paddingHorizontal: 10,
    color: "#fff",
  },
});
