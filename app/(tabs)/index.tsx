import { Image } from 'expo-image';
import { Button, Platform, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadToken = async () => {
      const token = await AsyncStorage.getItem('userToken');
      setIsLoggedIn(!!token);
    };

    loadToken();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    setIsLoggedIn(false);
    router.replace('/login');
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Bienvenido</ThemedText>
        <HelloWave />
      </ThemedView>

      {isLoggedIn ? (
        <ThemedView style={styles.stepContainer}>
          <ThemedText type="subtitle">Sesión iniciada</ThemedText>
          <Button title="Cerrar sesión" onPress={handleLogout} />
        </ThemedView>
      ) : (
        <>
          <ThemedView style={styles.stepContainer}>
            <ThemedText type="subtitle">Inicia sesión o regístrate</ThemedText>
            <ThemedText>
              Usa los botones abajo para abrir las pantallas de registro e inicio de sesión.
            </ThemedText>
          </ThemedView>

          <ThemedView style={styles.linkContainer}>
            <Link href="/login" style={styles.button}>
              <Link.Trigger>
                <ThemedText type="subtitle">Iniciar sesión</ThemedText>
              </Link.Trigger>
            </Link>
            <Link href="/register" style={styles.button}>
              <Link.Trigger>
                <ThemedText type="subtitle">Registrarse</ThemedText>
              </Link.Trigger>
            </Link>
          </ThemedView>
        </>
      )}

      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          {`Edita `}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>
          {` para controlar mejor el flujo de tu app.`}
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  linkContainer: {
    gap: 12,
    marginVertical: 16,
  },
  button: {
    borderWidth: 1,
    borderColor: '#1e90ff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
