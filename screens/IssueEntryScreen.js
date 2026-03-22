import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list';
import { TextInput, Button, Card } from 'react-native-paper';
import { useTheme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-root-toast';
import LanguageContext from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import BASE_URL from '../utils/apiConfig'; 

export default function IssueEntryScreen({ navigation }) {
  const { colors } = useTheme();
  const { language } = useContext(LanguageContext);

  const [formState, setFormState] = useState({
    roomNumber: '',
    issueTitle: '',
    issueDescription: '',
    category: '',
    source: '',
    assignedPerson: '',
  });

  const [username, setUsername] = useState('');
  const [hotelId, setHotelId] = useState('');
  const [assignedUsers, setAssignedUsers] = useState([]);
  const [selectedUserEmail, setSelectedUserEmail] = useState('');

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedAssignedPerson, setSelectedAssignedPerson] = useState('');

  const t = {
    en: {
      roomNumber: 'Room Number',
      issueTitle: 'Issue Title',
      issueDescription: 'Issue Description',
      category: 'Category',
      source: 'Source',
      assignedPerson: 'Assigned Person',
      submit: 'Submit Issue',
      maintenance: 'Maintenance',
      cleaning: 'Cleaning',
      other: 'Other',
    },
    es: {
      roomNumber: 'Número de Habitación',
      issueTitle: 'Título del Problema',
      issueDescription: 'Descripción del Problema',
      category: 'Categoría',
      source: 'Fuente',
      assignedPerson: 'Persona Asignada',
      submit: 'Enviar Problema',
      maintenance: 'Mantenimiento',
      cleaning: 'Limpieza',
      other: 'Otro',
    },
  }[language] || {};

  const categoryData = [
    { key: '1', value: t.maintenance },
    { key: '2', value: t.cleaning },
    { key: '3', value: t.other },
  ];

  useEffect(() => {
    const fetchInitialData = async () => {
      const storedUsername = await AsyncStorage.getItem('username');
      const storedHotelId = await AsyncStorage.getItem('hotelid');
      setUsername(storedUsername || '');
      setHotelId(storedHotelId || '');

      try {
        const res = await fetch(`${BASE_URL}/Maintenance/assigned-users`);
        const json = await res.json();
        if (json.success) {
          const userData = json.data.map((u, i) => ({ key: i.toString(), value: u.fullName, email: u.email }));
          setAssignedUsers(userData);
        } else {
          console.warn('Failed to fetch assigned users:', json.message);
        }
      } catch (error) {
        console.error('Error fetching assigned users:', error);
      }
    };

    fetchInitialData();
  }, []);

  const handleChange = (key, value) => {
    setFormState({ ...formState, [key]: value });
  };

  const handleSubmit = async () => {
    if (!username || !hotelId) {
      Toast.show('User session missing. Please log in again.', { duration: Toast.durations.LONG });
      return;
    }

    const issuePayload = {
      ...formState,
      addUser: username,
      hotelId: hotelId,
      assignedPersonEmail: selectedUserEmail,
    };

    try {
      const res = await fetch(`${BASE_URL}/Maintenance/add-issue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issuePayload),
      });

      if (!res.ok) throw new Error((await res.json()).message || 'Submission failed');

      Toast.show('Issue submitted successfully!', {
        duration: Toast.durations.LONG,
        position: Toast.positions.BOTTOM,
        shadow: true,
        animation: true,
        hideOnPress: true,
        delay: 0,
      });



      

    if (selectedUserEmail) {
      fetch(`${BASE_URL}/Maintenance/send-notification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: selectedUserEmail,
          title: 'New Issue Assigned',
          body: `A new issue "${formState.issueTitle}" has been assigned to you.`,
          issueId: '12345', // Optional: could be returned from add-issue
        }),
      }).catch(err => console.error('Push notification error:', err));
    }




      setFormState({
        roomNumber: '',
        issueTitle: '',
        issueDescription: '',
        category: '',
        source: '',
        assignedPerson: '',
      });

      setSelectedCategory('');
      setSelectedAssignedPerson('');
      setSelectedUserEmail('');
    } catch (err) {
      console.error('Error:', err.message);
      Alert.alert('Error submitting issue:', err.message);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container(colors)}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.languageSwitcher}>
            <LanguageSwitcher />
          </View>

          <Card style={styles.card(colors)}>
            <Card.Content>

              <TextInput
                label={t.roomNumber}
                mode="outlined"
                value={formState.roomNumber}
                onChangeText={(text) => handleChange('roomNumber', text)}
                style={styles.input}
              />

              <TextInput
                label={t.issueTitle}
                mode="outlined"
                value={formState.issueTitle}
                onChangeText={(text) => handleChange('issueTitle', text)}
                style={styles.input}
              />

              <TextInput
                label={t.issueDescription}
                mode="outlined"
                value={formState.issueDescription}
                onChangeText={(text) => handleChange('issueDescription', text)}
                multiline
                numberOfLines={6}
                style={[styles.input, styles.textArea]}
              />

              {/* Category dropdown */}
              <SelectList
                setSelected={(val) => {
                  setSelectedCategory(val);
                  handleChange('category', val);
                }}
                data={categoryData}
                save="value"
                placeholder={t.category}
                boxStyles={styles.input}
                dropdownStyles={{ maxHeight: 150 }}
                dropdownItemStyles={{ paddingVertical: 10 }}
              />

              <TextInput
                label={t.source}
                mode="outlined"
                value={formState.source}
                onChangeText={(text) => handleChange('source', text)}
                style={styles.input}
              />

              {/* Assigned Person dropdown */}
              <SelectList
                setSelected={(val) => {
                  setSelectedAssignedPerson(val);
                  handleChange('assignedPerson', val);
                  const selectedUser = assignedUsers.find(u => u.value === val);
                  setSelectedUserEmail(selectedUser?.email || '');
                }}
                data={assignedUsers}
                save="value"
                placeholder={t.assignedPerson}
                boxStyles={styles.input}
                dropdownStyles={{ maxHeight: 150 }}
                dropdownItemStyles={{ paddingVertical: 10 }}
              />

              <Button mode="contained" onPress={handleSubmit} style={styles.button}>
                {t.submit}
              </Button>

            </Card.Content>
          </Card>

        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: (colors) => ({
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    justifyContent: 'center',
  }),
  card: (colors) => ({
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 8,
    elevation: 4,
  }),
  input: {
    marginBottom: 16,
  },
  textArea: {
    height: 120,
  },
  button: {
    marginTop: 16,
  },
  languageSwitcher: {
    position: 'absolute',
    top: 15,
    right: 15,
    zIndex: 10,
  },
});
