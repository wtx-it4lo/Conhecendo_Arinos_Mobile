import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
} from "lucide-react-native";

export default function Cadastro() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    router.push("/perfil");
  };

  const fields = [
    {
      label: "Nome Completo",
      name: "name",
      icon: User,
      placeholder: "Seu nome completo",
    },
    {
      label: "Email",
      name: "email",
      icon: Mail,
      placeholder: "seu@email.com",
      keyboard: "email-address",
    },
    {
      label: "Telefone",
      name: "phone",
      icon: Phone,
      placeholder: "(00) 00000-0000",
      keyboard: "phone-pad",
    },
    { label: "Cidade", name: "city", icon: MapPin, placeholder: "Sua cidade" },
    {
      label: "Senha",
      name: "password",
      icon: Lock,
      placeholder: "Mínimo 6 caracteres",
      secure: true,
    },
    {
      label: "Confirmar Senha",
      name: "confirmPassword",
      icon: Lock,
      placeholder: "Confirme sua senha",
      secure: true,
    },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container} bounces={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Criar Conta</Text>
        </View>

        <View style={styles.content}>
          {/* Ícone de boas-vindas */}
          <View style={styles.welcomeSection}>
            <View style={styles.iconCircle}>
              <User size={40} color="#008000" />
            </View>
            <Text style={styles.welcomeTitle}>
              Bem-vindo ao Conhecendo Arinos
            </Text>
            <Text style={styles.welcomeSubtitle}>
              Crie sua conta e comece a explorar as belezas da região
            </Text>
          </View>

          {/* Campos */}
          {fields.map((field) => (
            <View key={field.name} style={styles.inputGroup}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={styles.inputWrapper}>
                <field.icon
                  size={20}
                  color="#9CA3AF"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  value={(formData as any)[field.name]}
                  onChangeText={(val) => handleChange(field.name, val)}
                  keyboardType={(field.keyboard as any) || "default"}
                  secureTextEntry={field.secure}
                  autoCapitalize="none"
                />
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Criar Conta</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/perfil")}>
            <Text style={styles.loginLink}>
              Já tem uma conta?{" "}
              <Text style={{ color: "#008000", fontWeight: "bold" }}>
                Fazer login
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#008000",
    padding: 16,
    paddingTop: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backButton: { padding: 4 },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  content: { padding: 24 },
  welcomeSection: { alignItems: "center", marginBottom: 30 },
  iconCircle: {
    width: 80,
    height: 80,
    backgroundColor: "#E8F5E9",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeSubtitle: { fontSize: 14, color: "#6B7280", textAlign: "center" },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, color: "#6B7280", marginBottom: 6 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, height: 50, fontSize: 15 },
  submitButton: {
    backgroundColor: "#008000",
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  submitButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  loginLink: { textAlign: "center", color: "#6B7280", fontSize: 14 },
});
