import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Modal,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";
import { auth } from "../../firebaseConfig";

const { width } = Dimensions.get("window");

const menuItems = [
  { id: 1, name: "Pasta", image: require("../../assets/images/pasta.jpg") },
  { id: 2, name: "Burger", image: require("../../assets/images/burger.jpg") },
  { id: 3, name: "Milk Tea", image: require("../../assets/images/milktea.jpg") },
  { id: 4, name: "Liquor", image: require("../../assets/images/liquor.jpg") },
  { id: 5, name: "Bread & Pastries", image: require("../../assets/images/bread.jpg") },
  { id: 6, name: "Junkfoods", image: require("../../assets/images/foods.jpg") },
];

const Create = () => {
  const { createGoal } = useGoals();
  const router = useRouter();
  const [selectedFood, setSelectedFood] = useState(null);

  const handleSubmit = async (food) => {
    await createGoal({
      title: food.name,
      quantity: 1,
      userId: auth.currentUser.uid,
      createdAt: new Date(),
    });
    setSelectedFood(null);
    router.push("/goals");
  };

  return (

    
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🍽 Choose Your Food</Text>

      <View style={styles.menuContainer}>
        {menuItems.map((food, index) => (
          <Animated.View
            key={food.id}
            entering={FadeInDown.delay(index * 100).springify()}
            style={styles.card}
          >
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setSelectedFood(food)}
              style={styles.cardInner}
            >
              <Image source={food.image} style={styles.image} />

              {/* Gradient overlay */}
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.6)"]}
                style={styles.gradient}
              >
                <Text style={styles.foodName}>{food.name}</Text>
              </LinearGradient>

              {/* Floating + Button */}
              <TouchableOpacity
                onPress={() => setSelectedFood(food)}
                style={styles.addBtn}
              >
                <Text style={styles.addText}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* Confirmation Modal */}
      <Modal
        visible={!!selectedFood}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedFood(null)}
      >
        <View style={styles.modalContainer}>
          <BlurView intensity={90} tint="light" style={styles.modalBox}>
            {selectedFood && (
              <>
                <Text style={styles.modalText}>
                  Add <Text style={styles.highlight}>{selectedFood.name}</Text> to your cart?
                </Text>

                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalBtn, styles.confirmBtn]}
                    onPress={() => handleSubmit(selectedFood)}
                  >
                    <Text style={styles.btnText}>Yes</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.modalBtn, styles.cancelBtn]}
                    onPress={() => setSelectedFood(null)}
                  >
                    <Text style={styles.btnText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </BlurView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Create;

const CARD_SIZE = width / 2 - 25;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
    paddingTop: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: CARD_SIZE,
    height: 200,
    margin: 10,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
  },
  cardInner: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: 10,
  },
  foodName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowRadius: 3,
  },
  addBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.85)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  addText: {
    fontSize: 22,
    color: "#ff758c",
    fontWeight: "700",
    marginTop: -2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalBox: {
    width: 280,
    padding: 25,
    borderRadius: 25,
    alignItems: "center",
    overflow: "hidden",
  },
  modalText: {
    fontSize: 17,
    textAlign: "center",
    color: "#333",
    marginBottom: 25,
  },
  highlight: {
    fontWeight: "700",
    color: "#ff758c",
  },
  modalButtons: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 6,
    borderRadius: 12,
    alignItems: "center",
  },
  confirmBtn: {
    backgroundColor: "#ff758c",
  },
  cancelBtn: {
    backgroundColor: "#aaa",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
