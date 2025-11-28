import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";

const DisabledTab = ({ children }: any) => (
  <View style={styles.disabledTabContainer}>{children}</View>
);

const MainTab = ({ children, ...props }: any) => (
  <View style={styles.mainTabContainer}>
    <View style={styles.mainTabBackground}>
      <HapticTab {...props} style={styles.mainTabButton}>
        {children}
      </HapticTab>
    </View>
  </View>
);

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2ea9e1",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {
          height: 90,
          backgroundColor: "#fff",
          borderTopColor: "#e2e8f0",
          borderTopWidth: 1,
        },
      }}
    >

      {/* ----------------------------------- */}
      {/*      ABA – ROLETAS (DESATIVADA)     */}
      {/* ----------------------------------- */}

      <Tabs.Screen
        name="roleta"
        options={{
          title: "Roleta",      // <- LABEL DA ABA
          tabBarLabel: "Roleta", // <- IMPORTANTE PARA WEB
          tabBarIcon: ({ color }) => (
            <IconSymbol
              name="circle.hexagonpath.fill"
              size={24}
              color={color}
            />
          ),
          tabBarButton: DisabledTab,
        }}
      />

      {/* ----------------------------------- */}
      {/*         ABA – MÁQUINAS             */}
      {/* ----------------------------------- */}

      <Tabs.Screen
        name="maquinas"
        options={{
          title: "Máquinas",
          tabBarLabel: "Máquinas",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="washer.fill" size={30} color={color} />
          ),
          tabBarButton: MainTab,
        }}
      />

      {/* ----------------------------------- */}
      {/*            ABA – PERFIL            */}
      {/* ----------------------------------- */}

      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarLabel: "Perfil",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="person.fill" size={24} color={color} />
          ),
        }}
      />

    </Tabs>
  );
}

const styles = StyleSheet.create({
  disabledTabContainer: {
    opacity: 0.4,
    alignItems: "center",
    justifyContent: "center",
  },
  mainTabContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -15,
  },
  mainTabBackground: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2ea9e1",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#2ea9e1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  mainTabButton: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
  },
});
