import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react-native";
import { ImageWithFallback } from "../../components/ImageWithFallback";

const mockPosts = [
  {
    id: 1,
    author: "Maria Silva",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    time: "2h atrás",
    content:
      "Adorei visitar as cachoeiras de Arinos! Recomendo a todos. Lugar incrível e cheio de natureza! 🌿",
    likes: 45,
    comments: 12,
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600",
  },
  {
    id: 2,
    author: "João Pereira",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    time: "4h atrás",
    content:
      "Que pôr do sol lindo no mirante de Arinos! Vale cada km de estrada 🌅",
    likes: 89,
    comments: 23,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
  },
  {
    id: 3,
    author: "Ana Costa",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    time: "6h atrás",
    content:
      "Poço Azul é simplesmente mágico! Água cristalina e natureza preservada 💧",
    likes: 120,
    comments: 34,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
  },
  {
    id: 4,
    author: "Carlos Mendes",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    time: "8h atrás",
    content:
      "Trilha incrível pela mata de Arinos. Natureza exuberante e muito contato com a fauna local 🦜",
    likes: 67,
    comments: 18,
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600",
  },
  {
    id: 5,
    author: "Fernanda Lima",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    time: "10h atrás",
    content:
      "Festival cultural de Arinos foi demais! Muita música, dança e comida típica 🎉",
    likes: 200,
    comments: 56,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600",
  },
  {
    id: 6,
    author: "Roberto Santos",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    time: "12h atrás",
    content: "Pesca no Rio Urucuia, uma experiência única! Arinos tem tudo 🎣",
    likes: 34,
    comments: 8,
    image: "https://images.unsplash.com/photo-1499084732479-de2c02d45fcc?w=600",
  },
  {
    id: 7,
    author: "Juliana Oliveira",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100",
    time: "1 dia atrás",
    content:
      "Comida típica mineira em Arinos é outra coisa! Feijão tropeiro, frango caipira... 😋",
    likes: 155,
    comments: 42,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
  },
  {
    id: 8,
    author: "Pedro Alves",
    avatar:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100",
    time: "1 dia atrás",
    content:
      "Camping às margens do rio em Arinos. Noite estrelada inesquecível ⭐",
    likes: 78,
    comments: 15,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600",
  },
];

export default function Feed() {
  const [likes, setLikes] = useState<{ [id: number]: boolean }>({});
  const [saved, setSaved] = useState<{ [id: number]: boolean }>({});
  const [refreshing, setRefreshing] = useState(false);

  const toggleLike = (id: number) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: number) => {
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <ScrollView
      style={{ backgroundColor: "#f5f5f5" }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#008000"]}
        />
      }
    >
      {/* Header do Feed */}
      <View style={styles.feedHeader}>
        <Text style={styles.feedHeaderTitle}>🌿 Conhecendo Arinos</Text>
        <Text style={styles.feedHeaderSubtitle}>
          Veja o que está acontecendo
        </Text>
      </View>

      {mockPosts.map((post) => (
        <View key={post.id} style={styles.card}>
          {/* Header do Post */}
          <View style={styles.header}>
            <ImageWithFallback src={post.avatar} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.author}>{post.author}</Text>
              <Text style={styles.time}>{post.time}</Text>
            </View>
          </View>

          {/* Conteúdo */}
          <Text style={styles.content}>{post.content}</Text>

          {/* Imagem */}
          {post.image && (
            <ImageWithFallback src={post.image} style={styles.postImage} />
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.leftActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => toggleLike(post.id)}
              >
                <Heart
                  size={20}
                  color={likes[post.id] ? "#e74c3c" : "#666"}
                  fill={likes[post.id] ? "#e74c3c" : "none"}
                />
                <Text
                  style={[
                    styles.actionText,
                    likes[post.id] && { color: "#e74c3c" },
                  ]}
                >
                  {likes[post.id] ? post.likes + 1 : post.likes}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <MessageCircle size={20} color="#666" />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Share2 size={20} color="#666" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => toggleSave(post.id)}>
              <Bookmark
                size={20}
                color={saved[post.id] ? "#008000" : "#666"}
                fill={saved[post.id] ? "#008000" : "none"}
              />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  feedHeader: {
    backgroundColor: "#008000",
    padding: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  feedHeaderTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  feedHeaderSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 2,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 8,
    elevation: 2,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
  },
  author: { fontSize: 14, fontWeight: "bold" },
  time: { fontSize: 12, color: "#666" },
  content: { fontSize: 14, marginBottom: 12, lineHeight: 20, color: "#1F2937" },
  postImage: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  leftActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
    gap: 6,
  },
  actionText: { fontSize: 14, color: "#666" },
});
