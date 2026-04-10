import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../state/AuthContext';
import { useNotifications } from '../state/NotificationContext';

interface Props {
  onOpenNotifications: () => void;
  onOpenLogin: () => void;
}

const AboutScreen: React.FC<Props> = ({ onOpenNotifications, onOpenLogin }) => {
  const { session, isSignedIn, signOut } = useAuth();
  const { preferences, unreadCount, updatePreferences, pushNotification } = useNotifications();

  const handleLogout = () => {
    const displayName = session?.name ?? 'usuario';
    signOut();
    pushNotification({
      title: 'Sesión cerrada',
      body: `${displayName} salió de la app demo.`,
      category: 'auth',
    });
  };

  const toggleOrderUpdates = () => {
    updatePreferences({ orderUpdates: !preferences.orderUpdates });
  };

  const togglePromos = () => {
    const nextValue = !preferences.promos;
    updatePreferences({ promos: nextValue });

    if (nextValue) {
      pushNotification({
        title: 'Promociones activadas',
        body: 'Ahora recibirás avisos locales cuando agreguemos promos demo.',
        category: 'promo',
      });
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Cuenta y ajustes</Text>

      <View style={styles.card}>
        {isSignedIn ? (
          <>
            <Text style={styles.cardTitle}>Sesión activa</Text>
            <Text style={styles.profileName}>{session?.name}</Text>
            <Text style={styles.profileText}>{session?.email}</Text>
            <Text style={styles.helper}>
              Este login es local para Expo Go: no requiere backend y no procesa credenciales reales.
            </Text>
            <Pressable style={styles.secondaryButton} onPress={handleLogout}>
              <Text style={styles.secondaryButtonText}>Cerrar sesión</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.cardTitle}>Cuenta demo local</Text>
            <Text style={styles.helper}>
              El acceso ahora vive en una pantalla aparte para que el flujo de compra no dependa de buscarlo aquí.
            </Text>
            <Pressable style={styles.primaryButton} onPress={onOpenLogin}>
              <Text style={styles.primaryButtonText}>Abrir login</Text>
            </Pressable>
          </>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Notificaciones</Text>
        <Text style={styles.helper}>
          Bandeja local con {unreadCount} pendiente{unreadCount === 1 ? '' : 's'}.
        </Text>

        <Pressable style={styles.preferenceRow} onPress={toggleOrderUpdates}>
          <View>
            <Text style={styles.preferenceTitle}>Actualizaciones de órdenes</Text>
            <Text style={styles.preferenceText}>Confirmaciones al comprar y cambios del carrito.</Text>
          </View>
          <View style={[styles.toggle, preferences.orderUpdates && styles.toggleOn]}>
            <Text style={[styles.toggleLabel, preferences.orderUpdates && styles.toggleLabelOn]}>
              {preferences.orderUpdates ? 'ON' : 'OFF'}
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.preferenceRow} onPress={togglePromos}>
          <View>
            <Text style={styles.preferenceTitle}>Promociones demo</Text>
            <Text style={styles.preferenceText}>Avisos internos para campañas y novedades locales.</Text>
          </View>
          <View style={[styles.toggle, preferences.promos && styles.toggleOn]}>
            <Text style={[styles.toggleLabel, preferences.promos && styles.toggleLabelOn]}>
              {preferences.promos ? 'ON' : 'OFF'}
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={onOpenNotifications}>
          <Text style={styles.secondaryButtonText}>Abrir centro de notificaciones</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Acerca del restaurante</Text>
        <Text style={styles.text}>
          Direccion: Av. Demo 123, Guadalajara{'\n\n'}
          Horario: Lun-Dom 9:00-22:00{'\n\n'}
          Tel: (33) 0000-0000{'\n\n'}
          Este prototipo procesa login, pagos y notificaciones en modo demo local. No usa backend robusto ni
          procesa cobros reales.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 28 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  helper: { fontSize: 14, color: '#4B5563', lineHeight: 20, marginTop: 6, marginBottom: 12 },
  primaryButton: {
    backgroundColor: '#111827',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 13,
  },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryButton: {
    marginTop: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryButtonText: { color: '#1D4ED8', fontSize: 14, fontWeight: '700' },
  profileName: { marginTop: 10, fontSize: 20, fontWeight: '700', color: '#111827' },
  profileText: { marginTop: 4, color: '#4B5563' },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  preferenceTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  preferenceText: { marginTop: 4, color: '#6B7280', maxWidth: 220, lineHeight: 18 },
  toggle: {
    minWidth: 56,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  toggleOn: {
    backgroundColor: '#DBEAFE',
    borderColor: '#60A5FA',
  },
  toggleLabel: { color: '#6B7280', fontWeight: '700', fontSize: 12 },
  toggleLabelOn: { color: '#1D4ED8' },
  text: { fontSize: 15, color: '#333', lineHeight: 22 },
});

export default AboutScreen;
