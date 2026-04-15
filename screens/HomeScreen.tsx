import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

const data = [
  {
    title: "Scan new",
    icon: require("../assets/scan.png"),
  },
  {
    title: "Counterfeits",
    icon: require("../assets/canhbao.png"),
  },
  {
    title: "Success",
    icon: require("../assets/tichxanh.png"),
  },
  {
    title: "Directory",
    icon: require("../assets/lich.png"),
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.hello}>Hello 👋</Text>
          <Text style={styles.name}>Christie Doe</Text>
        </View>

        <Image
          source={require("../assets/anhdaidien.png")}
          style={styles.avatar}
        />
      </View>

      {/* YOUR INSIGHTS */}
      <Text style={styles.title}>Your Insights</Text>

      <View style={styles.grid}>
        {data.map((item, index) => (
          <View key={index} style={styles.box}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.text}>{item.title}</Text>
          </View>
        ))}
      </View>

      {/* EXPLORE MORE */}
      <View style={styles.exploreHeader}>
        <Text style={styles.exploreText}>Explore More</Text>
        <Text style={styles.arrow}>→</Text>
      </View>

      {/* 🔥 SCROLL NGANG */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 15 }}
      >
        <Image
          source={require("../assets/acsset1.png")}
          style={styles.exploreImg}
        />
        <Image
          source={require("../assets/acsset2.png")}
          style={styles.exploreImg}
        />
        <Image
          source={require("../assets/acsset3.png")}
          style={styles.exploreImg}
        />
      </ScrollView>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F8F9FB",
  },

  header: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  hello: {
    fontSize: 24,
    fontWeight: "bold",
  },

  name: {
    color: "#777",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: "48%",
    height: 180,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
  },

  icon: {
    width: 40,
    height: 40,
  },

  text: {
    fontSize: 15,
    fontWeight: "600",
  },

  exploreHeader: {
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  exploreText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  arrow: {
    fontSize: 20,
  },

  exploreImg: {
    width: 140, // 
    height: 110,
    borderRadius: 15,
    marginRight: 15, // 
  },
});