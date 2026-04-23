import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";
import { useRouter, usePathname } from "expo-router";
import { Home, MapPin, User, UserPlus, X, Leaf } from "lucide-react-native";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { path: "/", icon: Home, label: "Início" },
    { path: "/pontos", icon: MapPin, label: "Pontos Turísticos" },
    { path: "/perfil", icon: User, label: "Meu Perfil" },
    { path: "/cadastro", icon: UserPlus, label: "Criar Conta" },
  ];

  const navigateTo = (path: string) => {
    onClose();
    router.push(path as any);
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Pressable style={styles.backdrop} onPress={onClose} />

        {/* Menu Lateral */}
        <View style={styles.menuContainer}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.brand}>
                <Leaf size={32} color="#fff" />
                <Text style={styles.brandText}>Conhecendo Arinos</Text>
              </View>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <X size={24} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.subtitle}>
              Explore as belezas naturais e culturais da região
            </Text>
          </View>

          {/* Navegação */}
          <View style={styles.nav}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.path);

              return (
                <TouchableOpacity
                  key={item.path}
                  onPress={() => navigateTo(item.path)}
                  style={[styles.navLink, isActive && styles.navLinkActive]}
                >
                  <Icon size={20} color={isActive ? "#fff" : "#4B5563"} />
                  <Text
                    style={[styles.navText, isActive && styles.navTextActive]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.versionCard}>
              <Text style={styles.versionText}>Versão 1.0.0</Text>
              <Text style={styles.versionText}>© 2026 Conhecendo Arinos</Text>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: "row" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  menuContainer: {
    width: 280,
    backgroundColor: "#fff",
    height: "100%",
    elevation: 16,
  },
  header: { backgroundColor: "#008000", padding: 24, paddingTop: 60 },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  closeButton: { padding: 4 },
  subtitle: { color: "rgba(255,255,255,0.8)", fontSize: 13 },
  nav: { padding: 16 },
  navLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  navLinkActive: { backgroundColor: "#008000" },
  navText: { color: "#4B5563", fontSize: 15 },
  navTextActive: { color: "#fff", fontWeight: "bold" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  versionCard: { backgroundColor: "#F3F4F6", padding: 12, borderRadius: 8 },
  versionText: { fontSize: 10, color: "#9CA3AF", textAlign: "center" },
});
