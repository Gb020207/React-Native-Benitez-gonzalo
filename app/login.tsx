import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    setError('');

    if (!email.includes('@')) {
      setError('Ingresa un email válido');
      return;
    }

    if (password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres');
      return;
    }

    try {
      await AsyncStorage.setItem('userToken', 'demo-token');
      Alert.alert('Bienvenido', 'Inicio de sesión exitoso');
      router.replace('/');
    } catch (e) {
      setError('No se pudo guardar la sesión');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar sesión</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button title="Entrar" onPress={handleLogin} />

      <Text style={styles.bottomText}>¿No tienes cuenta?</Text>
      <Link href="/register" style={styles.link}>
        <Text style={styles.linkText}>Crear cuenta</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  error: {
    color: '#c00',
    marginBottom: 12,
  },
  bottomText: {
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  link: {
    alignSelf: 'center',
  },
  linkText: {
    color: '#1e90ff',
    fontWeight: '600',
  },
});
