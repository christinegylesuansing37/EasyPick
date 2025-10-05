import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Animatable from "react-native-animatable";
import { SafeAreaView } from "react-native-safe-area-context";

const EditOrder = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const docRef = doc(db, "goals", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setFoodName(data.title);
          setQuantity(data.quantity ?? 1);
        }
      } catch (err) {
        console.log("Error fetching order:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : prev));

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      const docRef = doc(db, "goals", id);
      await updateDoc(docRef, { quantity });
      Keyboard.dismiss();
      router.push("/goals");
    } catch (err) {
      console.log("Update error:", err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#21cc8d" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#f6f7fb", "#e6eefc"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Order</Text>
        </View>

        {/* CARD */}
        <Animatable.View
          animation="fadeInUp"
          duration={600}
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <BlurView intensity={70} tint="light" style={styles.card}>
            <Text style={styles.label}>Food Name</Text>
            <TextInput
              value={foodName}
              editable={false}
              style={[styles.input, { color: "#333" }]}
            />

            <Text style={styles.label}>Quantity</Text>

            <View style={styles.stepperContainer}>
              <TouchableOpacity
                onPress={decreaseQty}
                disabled={quantity === 1}
                style={[
                  styles.stepBtn,
                  quantity === 1 && { opacity: 0.4 },
                ]}
              >
                <Ionicons name="remove" size={18} color="#fff" />
              </TouchableOpacity>

              <Text style={styles.qtyText}>{quantity}</Text>

              <TouchableOpacity onPress={increaseQty} style={styles.stepBtn}>
                <Ionicons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>

            <Pressable
              onPress={handleUpdate}
              style={({ pressed }) => [
                styles.updateBtn,
                { opacity: pressed || updating ? 0.7 : 1 },
              ]}
            >
              <LinearGradient
                colors={["#21cc8d", "#1dbb80"]}
                style={styles.gradientBtn}
              >
                <Text style={styles.updateText}>
                  {updating ? "Updating..." : "Update Order"}
                </Text>
              </LinearGradient>
            </Pressable>
          </BlurView>
        </Animatable.View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default EditOrder;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
  },
  backBtn: {
    marginRight: 12,
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: 8,
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
  card: {
    width: "90%",
    borderRadius: 20,
    padding: 22,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 5,
    backgroundColor: "rgba(255,255,255,0.8)",
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.8)",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 18,
  },
  stepperContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(245,245,245,0.9)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 25,
  },
  stepBtn: {
    backgroundColor: "#21cc8d",
    padding: 10,
    borderRadius: 10,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  updateBtn: {
    borderRadius: 12,
    overflow: "hidden",
  },
  gradientBtn: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
  },
  updateText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f7fb",
  },
});
