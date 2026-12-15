import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.title}>Modul 6</Text>
        <Text style={styles.subtitle}>Push Notification</Text>
        <Link href="/local" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.85}>
            <Text style={styles.buttonText}>Local Notifications</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/push" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.85}>
            <Text style={styles.buttonText}>Push Token</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#09090b' },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: { color: '#fafafa', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#71717a', fontSize: 14, textAlign: 'center', marginBottom: 20 },
  button: {
    backgroundColor: '#fafafa',
    height: 46,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: '#09090b', fontWeight: '700', fontSize: 14 },
});
