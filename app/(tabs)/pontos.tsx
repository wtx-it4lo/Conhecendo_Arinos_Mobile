import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Link } from "expo-router";
import { MapPin, Star } from "lucide-react-native";
import { ImageWithFallback } from "../../components/ImageWithFallback";
import { touristPoints } from "../../data/touristPoints";

export default function Pontos() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Pontos Turísticos</Text>
        <Text style={styles.subtitle}>
          Descubra as belezas naturais e culturais de Arinos
        </Text>
      </View>

      <View style={styles.list}>
        {touristPoints.map((point) => (
          <Link key={point.id} href={`/pontos/${point.id}`} asChild>
            <TouchableOpacity style={styles.card} activeOpacity={0.9}>
              <View style={styles.imageContainer}>
                <ImageWithFallback src={point.image} style={styles.image} />
                <View style={styles.ratingBadge}>
                  <Star size={12} color="#ffffff" fill="#ffffff" />
                  <Text style={styles.ratingText}>{point.rating}</Text>
                </View>
              </View>

              <View style={styles.info}>
                <View style={styles.infoHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pointName}>{point.name}</Text>
                    <Text style={styles.pointType}>{point.type}</Text>
                  </View>
                  <View style={styles.distanceContainer}>
                    <MapPin size={14} color="#008000" />
                    <Text style={styles.distanceText}>{point.distance}</Text>
                  </View>
                </View>
                <Text style={styles.description} numberOfLines={2}>
                  {point.description}
                </Text>
              </View>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { marginBottom: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: { fontSize: 14, color: "#6B7280" },
  list: { gap: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 16,
  },
  imageContainer: { height: 180, position: "relative" },
  image: { width: "100%", height: "100%" },
  ratingBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#008000",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: { color: "#ffffff", fontSize: 12, fontWeight: "bold" },
  info: { padding: 16 },
  infoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  pointName: { fontSize: 16, fontWeight: "bold", color: "#1F2937" },
  pointType: { fontSize: 12, color: "#9CA3AF" },
  distanceContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  distanceText: { fontSize: 12, color: "#008000", fontWeight: "600" },
  description: { fontSize: 13, color: "#6B7280", lineHeight: 18 },
});
