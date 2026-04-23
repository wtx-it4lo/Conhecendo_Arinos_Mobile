import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  MapPin,
  Star,
  Navigation,
  Clock,
  DollarSign,
} from "lucide-react-native";
import * as Linking from "expo-linking";
import { touristPoints } from "../../data/touristPoints";
import { ImageWithFallback } from "../../components/ImageWithFallback";

const { width } = Dimensions.get("window");

export default function PointDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const point = touristPoints.find((p) => p.id === Number(id));

  const additionalImages = [
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=600&h=400&fit=crop",
  ];

  if (!point) {
    return (
      <View style={styles.center}>
        <Text>Ponto turístico não encontrado.</Text>
      </View>
    );
  }

  const handleOpenMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${point.latitude},${point.longitude}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} bounces={false}>
      <View>
        <ImageWithFallback src={point.image} style={styles.mainImage} />
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{point.name}</Text>
          <View style={styles.row}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{point.type}</Text>
            </View>
            <View style={styles.rating}>
              <Star size={16} color="#EAB308" fill="#EAB308" />
              <Text style={styles.ratingText}>{point.rating}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <MapPin size={20} color="#008000" />
            <Text style={styles.infoLabel}>Distância</Text>
            <Text style={styles.infoValue}>{point.distance}</Text>
          </View>
          <View style={styles.infoItem}>
            <Clock size={20} color="#008000" />
            <Text style={styles.infoLabel}>Duração</Text>
            <Text style={styles.infoValue}>2-3h</Text>
          </View>
          <View style={styles.infoItem}>
            <DollarSign size={20} color="#008000" />
            <Text style={styles.infoLabel}>Entrada</Text>
            <Text style={styles.infoValue}>Grátis</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre</Text>
          <Text style={styles.description}>{point.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Galeria de Fotos</Text>
          <View style={styles.gallery}>
            {additionalImages.map((img, index) => (
              <ImageWithFallback
                key={index}
                src={img}
                style={styles.galleryImage}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.navButton} onPress={handleOpenMaps}>
          <Navigation size={20} color="#fff" />
          <Text style={styles.navButtonText}>Abrir Rotas no Mapa</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  mainImage: { width: "100%", height: 260 },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    padding: 10,
  },
  content: { padding: 20 },
  headerInfo: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  tag: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: { color: "#2E7D32", fontSize: 12, fontWeight: "bold" },
  rating: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontWeight: "bold" },
  infoGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginVertical: 20,
  },
  infoItem: { alignItems: "center", flex: 1 },
  infoLabel: { fontSize: 10, color: "#666", marginTop: 4 },
  infoValue: { fontSize: 13, fontWeight: "600" },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  description: { color: "#4B5563", lineHeight: 20 },
  gallery: { flexDirection: "row", gap: 8 },
  galleryImage: { width: (width - 56) / 3, height: 90, borderRadius: 8 },
  navButton: {
    backgroundColor: "#008000",
    flexDirection: "row",
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },
  navButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
