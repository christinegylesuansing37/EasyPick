import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { GoalsProvider } from "../../contexts/GoalsContext";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useRouter } from "expo-router";
import { View, ActivityIndicator, StyleSheet, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

export default function OrdersLayout() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      }
      setChecking(false);
    });
    return unsub;
  }, []);

  if (checking) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#21cc8d" />
      </View>
    );
  }

  return (
    <GoalsProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
            marginBottom: 4,
          },
          tabBarStyle: {
            position: "absolute",
            bottom: 15,
            left: 20,
            right: 20,
            height: 65,
            borderRadius: 20,
            backgroundColor: "transparent",
            elevation: 0,
            borderTopWidth: 0,
          },
          tabBarBackground: () => (
            <View style={StyleSheet.absoluteFill}>
              <BlurView
                intensity={60}
                tint="light"
                style={{
                  flex: 1,
                  borderRadius: 20,
                  overflow: "hidden",
                }}
              >
                <LinearGradient
                  colors={["#ffffffcc", "#e6eefc"]}
                  style={{ flex: 1, borderRadius: 20 }}
                />
              </BlurView>
            </View>
          ),
          tabBarActiveTintColor: "#21cc8d",
          tabBarInactiveTintColor: "#888",
        }}
      >
        {/* Home / Orders View */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Orders",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "fast-food" : "fast-food-outline"}
                size={24}
                color={focused ? "#21cc8d" : "#666"}
              />
            ),
          }}
        />

        {/* Add Order */}
        <Tabs.Screen
          name="create"
          options={{
            title: "Add Order",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "add-circle" : "add-circle-outline"}
                size={26}
                color={focused ? "#21cc8d" : "#666"}
              />
            ),
          }}
        />

        {/* Hidden Edit Route */}
        <Tabs.Screen
          name="edit/[id]"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </GoalsProvider>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f7fb",
  },
});
