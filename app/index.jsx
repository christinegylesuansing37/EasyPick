import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  ScrollView,
   ImageBackground,
} from "react-native";
import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";

const CATEGORIES = [
  { name: "Burger", image: require("../assets/images/burger.jpg") },
  { name: "Pasta", image: require("../assets/images/pasta.jpg") },
  { name: "Milk Tea", image: require("../assets/images/milktea.jpg") },
  { name: "Bread & Pastries", image: require("../assets/images/bread.jpg") },
  { name: "Liquor", image: require("../assets/images/liquor.jpg") },
  { name: "Junkfoods", image: require("../assets/images/foods.jpg") },
];

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.replace("/auth/login");
      } else {
        setUser(u);
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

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
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
<Animatable.View
  animation="fadeInDown"
  duration={600}
  style={styles.header}
>
  <View>
    <Text style={styles.greet}>
      Hey, {user?.email?.split("@")[0] || "Foodie"} 👋
    </Text>
    <Text style={styles.subtitle}>What would you like to order today?</Text>
  </View>

  {/* LOGOUT BUTTON */}
  <TouchableOpacity
    onPress={async () => {
      try {
        await auth.signOut();
        router.replace("/auth/login");
      } catch (error) {
        console.error("Error logging out:", error);
      }
    }}
    activeOpacity={0.7}
    style={styles.logoutBtn}
  >
    <Ionicons name="log-out-outline" size={26} color="#21cc8d" />
  </TouchableOpacity>
</Animatable.View>


        {/* FEATURED CARD */}
        <Animatable.View
          animation="fadeInUp"
          delay={150}
          duration={700}
          style={{ marginHorizontal: 20, marginTop: 20 }}
        >
          <BlurView intensity={65} tint="light" style={styles.featureCard}>
            <ImageBackground
  source={require("../assets/images/combo.jpg")} // 🖼️ your image here
  style={styles.featureImage}
  imageStyle={{ borderRadius: 18 }}
>
  <View style={styles.overlayDark} />
  <Text style={styles.featureText}>Special Combo Deals 🍔</Text>
</ImageBackground>

          </BlurView>
        </Animatable.View>

        {/* CATEGORY GRID */}
        <Animatable.View
          animation="fadeInUp"
          delay={200}
          duration={800}
          style={styles.grid}
        >
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={styles.categoryCard}
              activeOpacity={0.8}
              onPress={() => router.push("/goals")}
            >
              <Image source={cat.image} style={styles.categoryImage} />
              <View style={styles.overlay} />
              <Text style={styles.categoryName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </Animatable.View>
      </ScrollView>

      {/* FLOATING ADD BUTTON */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/goals/create")}
      >
        <LinearGradient
          colors={["#21cc8d", "#1dbb80"]}
          style={styles.addGradient}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f7fb",
  },
  header: {
    marginTop: 60,
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greet: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    marginTop: 4,
  },
  iconWrap: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  featureCard: {
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 4,
  },
  featureImage: {
    height: 130,
    justifyContent: "center",
    alignItems: "center",
  },
  featureText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginTop: 30,
  },
  categoryCard: {
    width: "43%",
    height: 140,
    borderRadius: 16,
    marginBottom: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 4,
  },
  categoryImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  categoryName: {
    position: "absolute",
    bottom: 10,
    left: 10,
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  addBtn: {
    position: "absolute",
    bottom: 30,
    right: 25,
    borderRadius: 30,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },
  addGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutBtn: {
  backgroundColor: "#fff",
  padding: 10,
  borderRadius: 14,
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 4 },
  shadowRadius: 6,
  elevation: 3,
},
overlayDark: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0, 0, 0, 0.3)", // subtle dark overlay for readability
},
featureImage: {
  height: 130,
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 18,
  overflow: "hidden",
},
featureText: {
  color: "#fff",
  fontSize: 20,
  fontWeight: "700",
  textShadowColor: "rgba(0, 0, 0, 0.3)",
  textShadowOffset: { width: 0, height: 2 },
  textShadowRadius: 4,
},

});
