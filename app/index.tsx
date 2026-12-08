import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>CS</Text>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Delivering to</Text>
          <Text style={styles.locationValue}>Hostel Block C · North Campus</Text>
        </View>

        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles, lamps..."
          placeholderTextColor="#6B7A90"
          accessibilityLabel="Search campus essentials"
          returnKeyType="search"
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.body}>
          Everything you need between lectures, labs and late-night study sessions —
          stationery, snacks, study gear, water bottles and room essentials, all in one place.
        </Text>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>Exam week is coming</Text>
          <Text style={styles.noticeBody}>
            Stock up on highlighters, sticky notes and energy snacks before the library gets busy.
          </Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>5</Text>
            <Text style={styles.infoLabel}>Categories</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>8am–11pm</Text>
            <Text style={styles.infoLabel}>Campus hours</Text>
          </View>
        </View>

        <Text style={styles.footer}>Browse only · Built for students, by students</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const NAVY = '#1B2A4A';
const GOLD = '#F2B134';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NAVY },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, gap: 14 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { fontSize: 18, fontWeight: '800', color: NAVY },
  headerText: { flex: 1 },
  appName: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
  tagline: { fontSize: 14, color: '#C9D3E6', marginTop: 2 },
  locationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#24375F',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  locationLabel: { fontSize: 13, color: '#C9D3E6' },
  locationValue: { fontSize: 13, fontWeight: '700', color: GOLD },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: NAVY,
  },
  content: {
    flexGrow: 1,
    backgroundColor: '#F5F7FB',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 16,
  },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: NAVY },
  body: { fontSize: 15, lineHeight: 22, color: '#3D4A60' },
  noticeCard: {
    backgroundColor: '#FFF4DB',
    borderLeftWidth: 4,
    borderLeftColor: GOLD,
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  noticeTitle: { fontSize: 16, fontWeight: '700', color: NAVY },
  noticeBody: { fontSize: 14, lineHeight: 20, color: '#3D4A60' },
  infoRow: { flexDirection: 'row', gap: 12 },
  infoBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  infoValue: { fontSize: 18, fontWeight: '800', color: NAVY },
  infoLabel: { fontSize: 12, color: '#6B7A90', marginTop: 4 },
  footer: { fontSize: 12, color: '#6B7A90', textAlign: 'center', marginTop: 8 },
});
