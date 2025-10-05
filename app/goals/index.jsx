import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import * as Animatable from "react-native-animatable";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { auth, db } from "../../firebaseConfig";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
} from "firebase/firestore";

/* ---------- IMAGE MAP (lowercase keys) ---------- */
/* Use lowercase keys so titles map reliably regardless of capitalization/extra spaces */
const FOOD_IMAGES = {
  pasta: require("../../assets/images/pasta.jpg"),
  burger: require("../../assets/images/burger.jpg"),
  "milk tea": require("../../assets/images/milktea.jpg"),
  liquor: require("../../assets/images/liquor.jpg"),
  "bread and pastries": require("../../assets/images/bread.jpg"),
  junkfoods: require("../../assets/images/foods.jpg"),
};

const Cart = () => {
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState({}); // { id: true }
  const [expanded, setExpanded] = useState({}); // { id: true }
  const router = useRouter();

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "goals"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setOrders(list);
    });

    return unsubscribe;
  }, []);

  /* Confirm then delete */
  const confirmDelete = (id) => {
    Alert.alert("Remove item", "Remove this item from your cart?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const ref = doc(db, "goals", id);
            await deleteDoc(ref);
          } catch (e) {
            console.log("Delete error:", e);
            Alert.alert("Error", "Could not delete item.");
          }
        },
      },
    ]);
  };

  const toggleFav = (id) => {
    setFavorites((p) => ({ ...p, [id]: !p[id] }));
  };

  const toggleExpand = (id) => {
    setExpanded((p) => ({ ...p, [id]: !p[id] }));
  };

  const getFoodImage = (title) => {
    if (!title) return null;
    const key = title.trim().toLowerCase();
    return FOOD_IMAGES[key] || null;
  };

  const formatDate = (ts) => {
    if (!ts) return "—";
    try {
      if (typeof ts === "object" && ts.seconds) {
        return new Date(ts.seconds * 1000).toLocaleString();
      }
      if (typeof ts === "string") return new Date(ts).toLocaleString();
      if (ts instanceof Date) return ts.toLocaleString();
      return String(ts);
    } catch {
      return "—";
    }
  };

  const renderItem = ({ item, index }) => {
    const img = getFoodImage(item.title);

    return (
      <Animatable.View
        animation="fadeInUp"
        delay={index * 80}
        duration={450}
        style={styles.cardWrapper}
      >

        <BlurView intensity={65} tint="light" style={styles.card}>
          <View style={styles.imageContainer}>
            {img ? (
              <Image source={img} style={styles.image} />
            ) : (
              <LinearGradient
                colors={["#a8edea", "#fed6e3"]}
                style={[styles.image, styles.noImage]}
              >
                <Text style={styles.noImageText}>No image</Text>
              </LinearGradient>
            )}

            <TouchableOpacity
              style={styles.heartBtn}
              onPress={() => {
                toggleFav(item.id);
              }}
            >
              <Animatable.View
                animation={favorites[item.id] ? "bounceIn" : undefined}
                duration={350}
              >
                <AntDesign
                  name={favorites[item.id] ? "heart" : "hearto"}
                  size={20}
                  color={favorites[item.id] ? "#e74c3c" : "#fff"}
                />
              </Animatable.View>
            </TouchableOpacity>
          </View>

          <Pressable onPress={() => toggleExpand(item.id)}>
            <Text style={styles.foodName}>{item.title || "Unnamed Item"}</Text>
            <Text style={styles.quantity}>
              Quantity: {item.quantity ?? 1}
            </Text>

            {expanded[item.id] && (
              <Animatable.View animation="fadeIn" duration={300}>
                <Text style={styles.extraInfo}>
                  Added on: {formatDate(item.createdAt)}
                </Text>
                {/* placeholder for future info (notes, calories) */}
              </Animatable.View>
            )}
          </Pressable>

          <View style={styles.actionRow}>
            <Pressable
              style={[styles.actionBtn, styles.editBtn]}
              onPress={() => router.push(`/goals/edit/${item.id}`)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </Pressable>

            <Pressable
              style={[styles.actionBtn, styles.delBtn]}
              onPress={() => confirmDelete(item.id)}
            >
              <Text style={styles.btnText}>Delete</Text>
            </Pressable>
          </View>
        </BlurView>
      </Animatable.View>
    );
  };

  return (
    <LinearGradient
      colors={["#f6f7fb", "#e6eefc"]}
      style={{ flex: 1, paddingTop: 30 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Text style={styles.title}>Your Cart</Text>

        <FlatList
          data={orders}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Your cart is empty. Add something!</Text>
          }
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Cart;

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
    color: "#222",
  },
  cardWrapper: {
    marginHorizontal: 16,
    marginVertical: 10,
  },
  gradientAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    borderRadius: 10,
    zIndex: 1,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    padding: 12,
    backgroundColor: "rgba(255, 255, 255, 1)",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
  },
  imageContainer: {
    position: "relative",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    resizeMode: "cover",
  },
  noImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: { color: "#fff", fontWeight: "700" },
  heartBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.28)",
    borderRadius: 20,
    padding: 8,
  },
  foodName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },
  quantity: {
    color: "#666",
    marginBottom: 6,
  },
  extraInfo: {
    color: "#444",
    fontSize: 13,
    marginTop: 6,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  actionBtn: {
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginLeft: 8,
  },
  editBtn: {
    backgroundColor: "#21cc8d",
  },
  delBtn: {
    backgroundColor: "#e74c3c",
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#777",
    fontStyle: "italic",
  },
});
