
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DropDownPicker from 'react-native-dropdown-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const Stack = createNativeStackNavigator();

const BASE_URL = 'http://192.168.0.117/ibarangay/api';

// Reusable Primary Button
function PrimaryButton({ title, onPress, style }) {
  return (
    <TouchableOpacity style={[styles.primaryButton, style]} onPress={onPress}>
      <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
}

// Reusable Header 
function ResidentHeader({ navigation }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goHome = () => {
    setMenuOpen(false);
    navigation.navigate('Home');
  };
  const goComplaint = () => {
    setMenuOpen(false);
    navigation.navigate('FileComplaint');
  };
  const goTrack = () => {
    setMenuOpen(false);
    navigation.navigate('TrackStatus');
  };
  const goService = () => {
    setMenuOpen(false);
    Alert.alert('Coming soon', 'Service request via mobile is not yet implemented.');
  };
  const goCertificate = () => {
    setMenuOpen(false);
    Alert.alert('Coming soon', 'Certificate request via mobile is not yet implemented.');
  };
  const goStaffLogin = () => {
    setMenuOpen(false);
    Linking.openURL('http://YOUR_SERVER_IP/ibarangay/staff/login.php');
  };

  return (
    <>
      {/* Overlay menu */}
      {menuOpen && (
        <View style={styles.menuOverlay}>
          <View style={styles.navbar}>
            <View style={styles.navLeft}>
              <View style={styles.navLogoCircle}>
                <Text style={styles.navLogoText}>iB</Text>
              </View>
              <View>
                <Text style={styles.navTopText}>Resident Portal</Text>
                <Text style={styles.navMainText}>iBarangay</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.navMenuIcon}
              onPress={() => setMenuOpen(false)}
            >
              <View style={styles.navMenuLine} />
              <View style={styles.navMenuLine} />
              <View style={styles.navMenuLine} />
            </TouchableOpacity>
          </View>

          <View style={styles.menuBody}>
            <TouchableOpacity onPress={goHome} style={styles.menuItem}>
              <Text style={styles.menuItemText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goComplaint} style={styles.menuItem}>
              <Text style={styles.menuItemText}>Submit Complaint</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goService} style={styles.menuItem}>
              <Text style={styles.menuItemText}>Request Service</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goCertificate} style={styles.menuItem}>
              <Text style={styles.menuItemText}>Request Certificate</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goTrack} style={styles.menuItem}>
              <Text style={styles.menuItemText}>Track Status</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={goStaffLogin} style={styles.menuStaffButton}>
              <Text style={styles.menuStaffText}>Staff / Admin Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Main navbar */}
      <View style={styles.navbar}>
        <View style={styles.navLeft}>
          <View style={styles.navLogoCircle}>
            <Text style={styles.navLogoText}>iB</Text>
          </View>
          <View>
            <Text style={styles.navTopText}>Resident Portal</Text>
            <Text style={styles.navMainText}>iBarangay</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.navMenuIcon}
          onPress={() => setMenuOpen(true)}
        >
          <View style={styles.navMenuLine} />
          <View style={styles.navMenuLine} />
          <View style={styles.navMenuLine} />
        </TouchableOpacity>
      </View>
    </>
  );
}

// Home / Resident Portal Landing
function HomeScreen({ navigation }) {
  const [announcements, setAnnouncements] = useState([]);
  const [annLoading, setAnnLoading] = useState(false);

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        setAnnLoading(true);
        const res = await fetch(`${BASE_URL}/announcements.php`);
        const data = await res.json();
        console.log('Announcements data:', data);

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.announcements)
          ? data.announcements
          : [];

        setAnnouncements(list);
      } catch (err) {
        console.error('Announcements error:', err);
        setAnnouncements([]);
      } finally {
        setAnnLoading(false);
      }
    };

    loadAnnouncements();
  }, []);

  // Local navigation helpers 
  const goComplaint = () => navigation.navigate('FileComplaint');
  const goTrack = () => navigation.navigate('TrackStatus');
  const goService = () => {
    Alert.alert('Coming soon', 'Service request via mobile is not yet implemented.');
  };
  const goCertificate = () => {
    Alert.alert('Coming soon', 'Certificate request via mobile is not yet implemented.');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#14532d'}}>
      <ResidentHeader navigation={navigation} />

      {/* Main content */}
      <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
        <View style={styles.pageInner}>
          {/* HERO */}
          <View style={styles.heroCard}>
            <Text style={styles.heroTitle}>Hello, Residents!</Text>
            <Text style={styles.heroText}>
              Welcome to your iBarangay Resident Portal. You can submit complaints,
              service requests, certificate requests, and stay updated with barangay
              announcements.
            </Text>

            <View style={styles.heroTrackOuter}>
              <TouchableOpacity style={styles.heroSearchPill} onPress={goTrack}>
                  <Text style={styles.heroSearchIconText}>🔍</Text>
                <Text style={styles.heroSearchText}>Track Complaint / Request</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.heroHint}>
              Use your tracking number to check the status anytime.
            </Text>
          </View>

          {/* CARDS */}
          <View>
            <View style={styles.portalCard}>
              <Text style={styles.cardTitle}>Submit a Complaint</Text>
              <Text style={styles.cardText}>
                Report issues such as noise, garbage, streetlights, and more.
              </Text>
              <PrimaryButton title="Go to complaint form" onPress={goComplaint} />
            </View>

            <View style={styles.portalCard}>
              <Text style={styles.cardTitle}>Submit a Service Request</Text>
              <Text style={styles.cardText}>
                Request assistance such as streetlight repair, road issues, or other
                community services.
              </Text>
              <PrimaryButton title="Go to service request" onPress={goService} />
            </View>

            <View style={styles.portalCard}>
              <Text style={styles.cardTitle}>Request a Certificate</Text>
              <Text style={styles.cardText}>
                Request barangay clearance, indigency, residency, and other certificates.
              </Text>
              <PrimaryButton title="Request certificate" onPress={goCertificate} />
            </View>

            <View style={styles.portalCard}>
              <Text style={styles.cardTitle}>Track Your Complaint / Request</Text>
              <Text style={styles.cardText}>
                Use your tracking number to view the latest status of your submitted
                items.
              </Text>
              <PrimaryButton title="Track now" onPress={goTrack} />
            </View>

            {/* ANNOUNCEMENTS */}
            <View style={styles.announcementsCard}>
              <View style={styles.annHeaderRow}>
                <Text style={styles.cardTitle}>Latest Announcements</Text>
                <View style={styles.badgeLatest}>
                  <Text style={styles.badgeText}>Up to 5 latest</Text>
                </View>
              </View>

              {annLoading && (
                <Text style={styles.annLoading}>Loading announcements…</Text>
              )}

              {!annLoading && announcements.length === 0 && (
                <Text style={styles.annEmpty}>No announcements available.</Text>
              )}

              {!annLoading &&
                announcements.map((ann, index) => (
                  <View key={ann.id ?? index} style={styles.annItem}>
                    <Text style={styles.annItemTitle}>{ann.title}</Text>
                    <Text style={styles.annMeta}>
                      Posted on {ann.created_at} · by {ann.author_name}
                    </Text>
                    <Text style={styles.annItemText}>
                      {ann.content || ann.body || ann.details}
                    </Text>
                    {index !== announcements.length - 1 && (
                      <View style={styles.annDivider} />
                    )}
                  </View>
                ))}
            </View>
          </View>
        </View>

        <Text style={styles.footerText}>© 2025 iBarangay Web System</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// File Complaint Screen
function FileComplaintScreen({ navigation }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [items, setItems] = useState([
  { label: "Noise", value: "Noise" },
  { label: "Garbage", value: "Garbage" },
  { label: "Streetlight", value: "Streetlight" },
  { label: "Road Issue", value: "Road Issue" },
  { label: "Others", value: "Others" },
]);

const pickPhoto = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permission needed', 'Allow photo access to upload proof.');
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.8,
  });

  if (!result.canceled) {
    setPhoto(result.assets[0]); 
  }
};

  const handleSubmit = async () => {
  if (!name.trim() || !contact.trim() || !address.trim() || !description.trim()) {
    Alert.alert('Missing fields', 'Please fill in all required fields (*)');
    return;
  }

  setLoading(true);

  try {
    const form = new FormData();
    form.append('name', name);
    form.append('contact', contact);
    form.append('address', address);
    form.append('type', type || 'General');
    form.append('description', description);

    if (photo?.uri) {
      const filename = photo.uri.split('/').pop() || `proof_${Date.now()}.jpg`;
      const ext = filename.split('.').pop() || 'jpg';

      form.append('proof', {
        uri: photo.uri,
        name: filename,
        type: `image/${ext}`,
      });
    }

    const response = await fetch(`${BASE_URL}/create_complaint.php`, {
      method: 'POST',
      body: form,
    });

    const data = await response.json();
    console.log('create_complaint response:', data);

    if (data.success) {
      Alert.alert('Complaint Submitted', `Your tracking number is:\n\n${data.tracking_no}`);
      setName('');
      setContact('');
      setAddress('');
      setType('');
      setDescription('');
      setPhoto(null);
      navigation.goBack();
    } else {
      Alert.alert('Error', data.message || 'Something went wrong.');
    }
  } catch (error) {
    console.error(error);
    Alert.alert('Network error', 'Could not contact the server.');
  } finally {
    setLoading(false);
  }
};


  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#14532d'}}>
      <ResidentHeader navigation={navigation} />

      <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
        <View style={styles.pageInner}>
          <View style={styles.formCard}>
            <View style={styles.complaintHeaderRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>Submit a Complaint</Text>
                <Text style={styles.subtitle}>
                  Report noise, garbage, streetlight issues, road concerns, or other
                  community problems. Your report will be reviewed by barangay staff.
                </Text>
              </View>
              <View style={styles.processingBadge}>
                <Text style={styles.processingBadgeTop}>Processing:</Text>
                <Text style={styles.processingBadgeMiddle}>3–5</Text>
                <Text style={styles.processingBadgeBottom}>working days</Text>
              </View>
            </View>

            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
            />

            <Text style={styles.label}>Contact Number *</Text>
            <TextInput
              style={styles.input}
              value={contact}
              onChangeText={setContact}
              placeholder="Phone number"
              keyboardType="phone-pad"
            />
            <Text style={styles.helperText}>
              You may be contacted for verification or updates.
            </Text>

            <Text style={styles.label}>Complete Address *</Text>
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="House no., street, purok, landmark"
            />
            <Text style={styles.helperText}>
              Include house number, street, purok, or landmark if possible.
            </Text>

           <Text style={styles.label}>Category (Optional)</Text>
              <DropDownPicker
                open={open}
                value={type}
                items={items}
                setOpen={setOpen}
                setValue={setType}
                setItems={setItems}
                placeholder="Select category…"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
              />

            <Text style={styles.label}>Description of Complaint *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe what happened, when, and where..."
              multiline
            />
            <Text style={styles.helperText}>
              Provide details like when it happened, exact location, and persons
              involved (if any).
            </Text>

            <Text style={styles.label}>Proof of Complaint (Photo)</Text>
            <Text style={styles.helperText}>
              Upload a photo as supporting proof.
            </Text>

            <PrimaryButton
              title={photo ? "Change Photo" : "Choose Photo"}
              onPress={pickPhoto}
              style={{ marginTop: 8 }}
            />

            {photo?.uri && (
              <>
                <Image
                  source={{ uri: photo.uri }}
                  style={{ width: '100%', height: 180, borderRadius: 10, marginTop: 10 }}
                  resizeMode="cover"
                />
                <Text style={styles.helperText}>
                  Selected: {photo.uri.split('/').pop()}
                </Text>
              </>
            )}

            {loading ? (
              <ActivityIndicator size="large" />
            ) : (
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.secondaryButton} onPress={handleCancel}>
                  <Text style={styles.secondaryButtonText}>Cancel</Text>
                </TouchableOpacity>
                <PrimaryButton title="Submit Complaint" onPress={handleSubmit} />
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Track Status Screen
function TrackStatusScreen({ navigation }) {
  const [trackingNo, setTrackingNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleTrack = async () => {
    if (!trackingNo.trim()) {
      Alert.alert('Missing tracking number', 'Please enter a tracking number.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`${BASE_URL}/track.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tracking_no: trackingNo }),
      });

      const data = await response.json();
      console.log('track.php response:', data);

      if (data.found) {
        setResult(data.record);
      } else {
        Alert.alert('Not found', data.message || 'No record found.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Network error', 'Could not contact the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#14532d'}}>
      <ResidentHeader navigation={navigation} />

      <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
        <View style={styles.pageInner}>
          <View style={styles.formCard}>
            <Text style={styles.title}>Track Complaint / Request / Certificates</Text>
            <Text style={styles.subtitle}>
              Enter your tracking number to check the latest status.
            </Text>

            <Text style={styles.label}>Tracking Number</Text>
            <TextInput
              style={styles.input}
              value={trackingNo}
              onChangeText={setTrackingNo}
              placeholder="e.g. C-20251201-0001"
            />

            {loading ? (
              <ActivityIndicator size="large" />
            ) : (
              <View style={styles.buttonGroup}>
                <PrimaryButton title="Check Status" onPress={handleTrack} />
              </View>
            )}

            {result && (
              <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>Record Found</Text>
                <Text>
                <Text style={styles.resultLabel}>Type: </Text> {result.module}
              </Text>
              <Text>
                <Text style={styles.resultLabel}>Category: </Text> {result.category}
              </Text>
              <Text>
                <Text style={styles.resultLabel}>Status: </Text>
             {result.status}</Text>
                <Text>Tracking No: {result.tracking_no}</Text>
                
                <Text>Created: {result.created_at}</Text>
                {result.updated_at && <Text>Updated: {result.updated_at}</Text>}
                {result.details && (
                  <>
                    <Text style={styles.resultLabel}>Details: </Text>
                    <Text>{result.details}</Text>
                  </>
                )}
                {result.proof_url && (
                <Image
                  source={{ uri: `http://192.168.0.117/ibarangay/${result.proof_url}` }}
                  style={{ width: '100%', height: 180, borderRadius: 10, marginTop: 10 }}
                  resizeMode="cover"
                />
              )}

              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Root App
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="FileComplaint" component={FileComplaintScreen} />
        <Stack.Screen name="TrackStatus" component={TrackStatusScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f3f1e8',
  },
  pageContent: {
    paddingBottom: 16,
  },
  pageInner: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },

  navbar: {
    backgroundColor: '#14532d',
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14
  },
  navLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navLogoCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  navLogoText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#14532d',
  },
  navTopText: {
    color: '#e5e7eb',
    fontSize: 11,
  },
  navMainText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  navMenuIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navMenuLine: {
    width: 18,
    height: 2,
    backgroundColor: '#ffffff',
    borderRadius: 999,
    marginVertical: 1,
  },

  heroCard: {
    backgroundColor: '#166534',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  heroText: {
    color: '#e5e7eb',
    fontSize: 13,
  },
  heroTrackOuter: {
    marginTop: 16,
    alignItems: 'flex-start',
  },
  heroSearchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'stretch',
  },
  heroSearchIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e5f3ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  heroSearchIconText: {
    fontSize: 14,
  },
  heroSearchText: {
    color: '#111827',
    fontSize: 13,
    fontWeight: '500',
  },
  heroHint: {
    color: '#e5e7eb',
    marginTop: 8,
    fontSize: 11,
  },

  portalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },

  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 13,
    color: '#555',
    marginBottom: 12,
  },

  announcementsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginTop: 4,
    marginBottom: 8,
  },
  annHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeLatest: {
    backgroundColor: '#facc15',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  annLoading: {
    fontSize: 12,
    color: '#555',
  },
  annEmpty: {
    fontSize: 12,
    color: '#777',
  },
  annItem: {
    marginTop: 4,
  },
  annItemTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  annMeta: {
    fontSize: 11,
    color: '#777',
    marginBottom: 2,
  },
  annItemText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 6,
  },
  annDivider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginTop: 4,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },

  helperText: {
    fontSize: 11,
    color: '#777',
    marginTop: 4,
  },

  buttonGroup: {
    marginTop: 16,
  },

  primaryButton: {
    flex: 1,
    backgroundColor: '#198754',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },

  buttonRow: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#adb5bd',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginRight: 8,
  },
  secondaryButtonText: {
    color: '#495057',
    fontWeight: '500',
  },

  resultBox: {
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  resultLabel: {
    marginTop: 8,
    fontWeight: '500',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#777',
    paddingBottom: 10,
  },

  menuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#14532d',
    zIndex: 999,
  },
  menuBody: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuItem: {
    paddingVertical: 8,
  },
  menuItemText: {
    color: '#e5e7eb',
    fontSize: 15,
  },
  menuStaffButton: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#ffffff',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  menuStaffText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },

  complaintHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  processingBadge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fde68a',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  processingBadgeTop: {
    fontSize: 9,
    color: '#92400e',
  },
  processingBadgeMiddle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#92400e',
    lineHeight: 20,
  },
  processingBadgeBottom: {
    fontSize: 9,
    color: '#92400e',
    textAlign: 'center',
  },
  dropdown: {
  borderColor: "#ddd",
  borderWidth: 1,
  borderRadius: 6,
  marginBottom: 10,
  backgroundColor: "#fff",
},

dropdownContainer: {
  borderColor: "#ddd",
  borderWidth: 1,
},


});
