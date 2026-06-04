import axios from "axios";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function App() {
  // State variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roll_no, setRollNo] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // Check if any field is empty
    if (!name || !email || !roll_no || !department) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true); // Show ActivityIndicator

    try {
      // Yahan apna correct local IP address dalein
      const response = await axios.post(
        "http://127.0.0.1:82/backend/register.php",
        {
          name: name,
          email: email,
          roll_no: roll_no,
          department: department,
        },
      );

      if (response.data.message === "Student registered successfully") {
        Alert.alert("Success", "Student registered successfully!");
        // Clear all fields
        setName("");
        setEmail("");
        setRollNo("");
        setDepartment("");
      } else {
        Alert.alert("Error", "Registration failed");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
      console.log(error);
    } finally {
      setLoading(false); // Hide ActivityIndicator
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Registration</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Roll Number"
        value={roll_no}
        onChangeText={setRollNo}
      />
      <TextInput
        style={styles.input}
        placeholder="Department"
        value={department}
        onChangeText={setDepartment}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Register</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: "#6c757d",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
