// screens/auth/Signup.jsx
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { router } from "expo-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace("/");
    } catch (err) {
      // show firebase message (or replace with friendly message if you prefer)
      setError(err?.message ?? "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#f6f7fb", "#e6eefc"]} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Animatable.Text
            animation="fadeInDown"
            duration={800}
            style={styles.title}
          >
            Create Account ✨
          </Animatable.Text>
          <Animatable.Text
            animation="fadeInDown"
            delay={200}
            style={styles.subtitle}
          >
            Join us and start ordering your cravings!
          </Animatable.Text>

          <Animatable.View animation="fadeInUp" delay={300}>
            <BlurView intensity={70} tint="light" style={styles.card}>
              <View style={styles.inputGroup}>
                <Ionicons name="mail-outline" size={20} color="#21cc8d" />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.inputGroup}>
                <Ionicons name="lock-closed-outline" size={20} color="#21cc8d" />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <TouchableOpacity
                style={[styles.signupBtn, loading && { opacity: 0.7 }]}
                onPress={handleSignup}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.signupText}>Sign Up</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push("/auth/login")}
                style={styles.switchLink}
              >
                <Text style={styles.switchText}>
                  Already have an account?{" "}
                  <Text style={styles.highlight}>Login</Text>
                </Text>
              </TouchableOpacity>
            </BlurView>
          </Animatable.View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 24 },
  title: { fontSize: 30, fontWeight: "800", textAlign: "center", color: "#222" },
  subtitle: { textAlign: "center", color: "#555", marginBottom: 40 },
  card: {
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  input: { flex: 1, paddingVertical: 12, marginLeft: 8 },
  signupBtn: {
    backgroundColor: "#21cc8d",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  signupText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  error: { color: "#e74c3c", marginBottom: 10, textAlign: "center" },
  switchLink: { marginTop: 18, alignItems: "center" },
  switchText: { color: "#555" },
  highlight: { color: "#21cc8d", fontWeight: "700" },
});
