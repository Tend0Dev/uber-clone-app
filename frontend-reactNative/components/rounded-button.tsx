import { StyleSheet, Text, TouchableOpacity } from "react-native";


interface ButtonProps {
    text: string;
    onPress: () => void;
    backgroundColor?: string;
    textColor?: string;
}

export default function RoundedButton({text, onPress,backgroundColor,  textColor}: ButtonProps) {
    return (
        <TouchableOpacity style={[styles.loginButton, { backgroundColor: backgroundColor || '#4da858' }]} onPress={onPress}>
            <Text style={[styles.loginButtonText, { color: textColor || '#000' }]}>{text}</Text>
        </TouchableOpacity>
               
    )
}


const styles = StyleSheet.create({
    loginButton: {
    width: '90%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginTop: 20,
    alignItems: 'center',
  },
  loginButtonText: { 
    fontWeight: 'bold',
    fontSize: 16,
  },

})