import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image } from "react-native";

// Screens
import HomeScreen from "./screens/HomeScreen";
import ScanScreen from "./screens/ScanScreen";
import CartScreen from "./screens/CartScreen";
import NotificationScreen from "./screens/NotificationScreen";
import HistoryScreen from "./screens/HistoryScreen";

const Tab = createBottomTabNavigator();

// 🔥 ICON TEMPLATE (dùng chung)
const iconImg = (source: any, focused: boolean) => (
  <Image
    source={source}
    style={{
      width: 24,
      height: 24,
      tintColor: focused ? "#4DA3FF" : "#999", // 👉 đổi màu
    }}
    resizeMode="contain"
  />
);

export default function Navigation() {
  return (
    <NavigationContainer>
 <Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: false,
    tabBarShowLabel: false,
    tabBarStyle: ((route) => {
      // Nếu tên màn hình là Scan, thì ẩn đi, ngược lại hiện bình thường
      if (route.name === "Scan") {
        return { display: "none" };
      }
      return {
        height: 150,           
        paddingBottom: 15,    
        paddingTop: 10,
        backgroundColor: "#fff",
      };
    })(route),
  })}
>

        {/* HOME */}
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) =>
              iconImg(require("./assets/icon1.png"), focused),
          }}
        />

        {/* NOTIFY */}
        <Tab.Screen
          name="Notify"
          component={NotificationScreen}
          options={{
            tabBarIcon: ({ focused }) =>
              iconImg(require("./assets/icon2.png"), focused),
          }}
        />

        {/* 🔥 SCAN (GIỮA) */}
        <Tab.Screen
          name="Scan"
          component={ScanScreen}
          options={{
            tabBarIcon: ({ focused }) =>
              iconImg(require("./assets/icon3.png"), focused),
          }}
        />

        {/* HISTORY */}
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarIcon: ({ focused }) =>
              iconImg(require("./assets/icon4.png"), focused),
          }}
        />

        {/* CART */}
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarIcon: ({ focused }) =>
              iconImg(require("./assets/icon5.png"), focused),
          }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
}