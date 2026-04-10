import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../state/AuthContext';
import { useNotifications } from '../state/NotificationContext';

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

const LoginScreen: React.FC<Props> = ({ onSuccess, onCancel }) => {
  const { isSignedIn, session, signIn, signOut } = useAuth();
  const { pushNotification } = useNotifications();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail.includes('@')) {
      Alert.alert('Correo invalido', 'Ingresa un correo valido para continuar.');
      return;
    }

    if (password.trim().length < 4) {
      Alert.alert('Contrasena muy corta', 'Usa al menos 4 caracteres para esta demo local.');
      return;
    }

    try {
      const result = signIn({ name, email: cleanEmail, password });
      pushNotification({
        title: result.isNewAccount ? 'Cuenta creada' : 'Sesion iniciada',
        body: result.isNewAccount
          ? `Se creo una cuenta local para ${result.session.email}.`
          : `Bienvenido de vuelta, ${result.session.name}.`,
        category: 'auth',
      });

      setPassword('');
      Alert.alert(
        result.isNewAccount ? 'Cuenta lista' : 'Acceso correcto',
        result.isNewAccount
          ? 'La cuenta se guardo dentro de esta app demo.'
          : 'Tu sesion local ya quedo activa.',
        [{ text: 'Continuar', onPress: onSuccess }]
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'INVALID_CREDENTIALS') {
        Alert.alert(
          'Contrasena incorrecta',
          'Ese correo ya existe en la app demo. Prueba con la misma contrasena usada al crearlo.'
        );
        return;
      }

      Alert.alert('No se pudo iniciar sesion', 'Intenta de nuevo.');
    }
  };

  const handleSignOut = () => {
    const displayName = session?.name ?? 'usuario';
    signOut();
    pushNotification({
      title: 'Sesion cerrada',
      body: `${displayName} salio de la app demo.`,
      category: 'auth',
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Acceso local</Text>
      <Text style={styles.subtitle}>
        Este login vive dentro de la app. Si el correo no existe todavia, se crea una cuenta demo al instante.
      </Text>

      <View style={styles.card}>
        {isSignedIn && session ? (
          <>
            <Text style={styles.cardTitle}>Sesion activa</Text>
            <Text style={styles.profileName}>{session.name}</Text>
            <Text style={styles.profileText}>{session.email}</Text>
            <Text style={styles.helper}>
              Puedes seguir usando la app o cerrar sesion para entrar con otra cuenta local.
            </Text>
            <Pressable style={styles.primaryButton} onPress={onSuccess}>
              <Text style={styles.primaryButtonText}>Continuar</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={handleSignOut}>
              <Text style={styles.secondaryButtonText}>Cerrar sesion</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.cardTitle}>Entrar o crear cuenta</Text>
            <Text style={styles.helper}>
              Usa un correo escolar cualquiera. La primera vez crea la cuenta; despues entra con la misma contrasena.
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Nombre"
              style={styles.input}
              autoCapitalize="words"
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Correo electronico"
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Contrasena demo"
              style={styles.input}
              secureTextEntry
            />
            <Pressable style={styles.primaryButton} onPress={handleSubmit}>
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </Pressable>
          </>
        )}
      </View>

      <Pressable style={styles.linkButton} onPress={onCancel}>
        <Text style={styles.linkButtonText}>Volver</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827' },
  subtitle: { marginTop: 8, color: '#4B5563', lineHeight: 21 },
  card: {
    marginTop: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  helper: { fontSize: 14, color: '#4B5563', lineHeight: 20, marginTop: 8, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 10,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
  },
  primaryButton: {
    backgroundColor: '#111827',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 13,
  },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryButton: {
    marginTop: 10,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryButtonText: { color: '#1D4ED8', fontSize: 14, fontWeight: '700' },
  profileName: { marginTop: 10, fontSize: 20, fontWeight: '700', color: '#111827' },
  profileText: { marginTop: 4, color: '#4B5563' },
  linkButton: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 10,
  },
  linkButtonText: { color: '#1D4ED8', fontSize: 15, fontWeight: '700' },
});

export default LoginScreen;
