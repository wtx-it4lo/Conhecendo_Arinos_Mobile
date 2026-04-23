import { Tabs } from "expo-router";
import { Home, MapPin, User, Menu, Map } from "lucide-react-native";
import { TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { SideMenu } from "../../components/SideMenu";

export default function TabsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#008000",
          headerStyle: { backgroundColor: "#008000" },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
          headerLeft: () => (
            <TouchableOpacity
              style={{ marginLeft: 15 }}
              onPress={() => setMenuOpen(true)}
            >
              <Menu size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Início",
            tabBarIcon: ({ color }) => <Home size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="pontos"
          options={{
            title: "Pontos",
            tabBarIcon: ({ color }) => <MapPin size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="mapa"
          options={{
            title: "Mapa",
            tabBarIcon: ({ color }) => <Map size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color }) => <User size={24} color={color} />,
          }}
        />
      </Tabs>
    </View>
  );
}
