import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  Mail,
  Phone,
  Calendar,
  Edit,
  Award,
  Camera,
  MapPin,
} from "lucide-react-native";
import { ImageWithFallback } from "../../components/ImageWithFallback";

const user = {
  name: "Usuario Teste",
  email: "teste@email.com",
  phone: "(38) 99999-8888",
  city: "Arinos, MG",
  memberSince: "Março 2025",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
  visitedPlaces: 12,
  favoriteSpots: 8,
};

const recentVisits = [
  {
    id: 1,
    name: "Cachoeira do Formiga",
    date: "15 Abr 2026",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=150&h=150&fit=crop",
  },
  {
    id: 2,
    name: "Mirante do Pôr do Sol",
    date: "10 Abr 2026",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=150&h=150&fit=crop",
  },
  {
    id: 3,
    name: "Poço Azul",
    date: "5 Abr 2026",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=150&h=150&fit=crop",
  },
];

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Icon size={20} color="#9CA3AF" />
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function Perfil() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} bounces={false}>
      {/* Header com Gradiente */}
      <LinearGradient colors={["#008000", "#006400"]} style={styles.header}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <ImageWithFallback src={user.avatar} style={styles.avatar} />
            <TouchableOpacity style={styles.cameraBtn}>
              <Camera size={16} color="#008000" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userCity}>{user.city}</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Estatísticas */}
        <View style={[styles.card, styles.statsCard]}>
          <View style={styles.statItem}>
            <View style={styles.statRow}>
              <MapPin size={18} color="#008000" />
              <Text style={styles.statNumber}>{user.visitedPlaces}</Text>
            </View>
            <Text style={styles.statLabel}>Lugares Visitados</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <View style={styles.statRow}>
              <Award size={18} color="#008000" />
              <Text style={styles.statNumber}>{user.favoriteSpots}</Text>
            </View>
            <Text style={styles.statLabel}>Favoritos</Text>
          </View>
        </View>

        {/* Informações Pessoais */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Informações Pessoais</Text>
            <TouchableOpacity>
              <Edit size={20} color="#008000" />
            </TouchableOpacity>
          </View>
          <View style={styles.infoList}>
            <InfoRow icon={Mail} label="Email" value={user.email} />
            <InfoRow icon={Phone} label="Telefone" value={user.phone} />
            <InfoRow
              icon={Calendar}
              label="Membro desde"
              value={user.memberSince}
            />
          </View>
        </View>

        {/* Visitas Recentes */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Visitas Recentes</Text>
          <View style={styles.visitsList}>
            {recentVisits.map((visit) => (
              <TouchableOpacity
                key={visit.id}
                style={styles.visitItem}
                onPress={() => router.push(`/pontos/${visit.id}`)}
              >
                <ImageWithFallback
                  src={visit.image}
                  style={styles.visitThumb}
                />
                <View>
                  <Text style={styles.visitName}>{visit.name}</Text>
                  <Text style={styles.visitDate}>{visit.date}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => router.push("/cadastro")}
        >
          <Text style={styles.registerBtnText}>Novo por aqui? Criar conta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { paddingTop: 60, alignItems: "center", paddingBottom: 60 },
  profileHeader: { alignItems: "center" },
  avatarContainer: { position: "relative", marginBottom: 12 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#fff",
  },
  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 8,
    elevation: 4,
  },
  userName: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
  },
  userCity: { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  content: { paddingHorizontal: 20, marginTop: -40 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  statsCard: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: { alignItems: "center" },
  statRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statNumber: { fontSize: 20, fontWeight: "bold" },
  statLabel: { fontSize: 12, color: "#6B7280", marginTop: 4 },
  divider: { width: 1, height: 40, backgroundColor: "#E5E7EB" },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
  infoList: { gap: 16 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoLabel: { fontSize: 12, color: "#9CA3AF" },
  infoValue: { fontSize: 14, color: "#1F2937" },
  visitsList: { marginTop: 12, gap: 12 },
  visitItem: { flexDirection: "row", alignItems: "center", gap: 12 },
  visitThumb: { width: 60, height: 60, borderRadius: 10 },
  visitName: { fontSize: 14, fontWeight: "500" },
  visitDate: { fontSize: 12, color: "#9CA3AF" },
  registerBtn: { padding: 16, alignItems: "center" },
  registerBtnText: { color: "#9CA3AF", fontSize: 14 },
});
