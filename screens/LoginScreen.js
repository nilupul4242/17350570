import React, { useState } from 'react';
<<<<<<< HEAD
import { 
  StyleSheet, 
  View, 
  Image, 
  Alert, 
  Keyboard, 
  TouchableWithoutFeedback, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView
} from 'react-native';
import { TextInput, Button, Card, useTheme } from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-root-toast';
import BASE_URL from '../utils/apiConfig';
import { registerForPushNotificationsAsync } from '../utils/push';
=======
import { StyleSheet, View, Image, Alert } from 'react-native';
import { TextInput, Button, Card, useTheme } from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Install AsyncStorage for secure storage
import Toast from 'react-native-root-toast';
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
<<<<<<< HEAD
      Toast.show('Please enter both username and password.!', {
        duration: Toast.durations.LONG,
        position: Toast.positions.BOTTOM,
      });
=======
      // Alert.alert('Validation Error', 'Please enter both username and password.');
            Toast.show('Please enter both username and password.!', {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            shadow: true,
            animation: true,
            hideOnPress: true,
            delay: 0,
          });
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
      return;
    }

    setLoading(true);

    try {
<<<<<<< HEAD
      const response = await axios.post(`${BASE_URL}/Maintenance/login`, {
=======
      const response = await axios.post('http://172.20.10.2:5000/api/Maintenance/login', {
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
        username,
        password,
      });

      if (response.status === 200 && response.data.success) {
        const { token, hotelId } = response.data;

<<<<<<< HEAD
        await AsyncStorage.setItem('authToken', token);
        await AsyncStorage.setItem('username', username);
        await AsyncStorage.setItem('hotelid', hotelId);

        await registerForPushNotificationsAsync();

        Toast.show('Login Successful.!', {
          duration: Toast.durations.LONG,
          position: Toast.positions.BOTTOM,
        });

        navigation.navigate('Dashboard');
      } else {
=======
        // Store token securely in AsyncStorage
        await AsyncStorage.setItem('authToken', token);
        await AsyncStorage.setItem('username', username);
         await AsyncStorage.setItem('hotelid', hotelId);


                    Toast.show('Login Successful.!', {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            shadow: true,
            animation: true,
            hideOnPress: true,
            delay: 0,
          });
         navigation.navigate('Dashboard');


      } else {

        
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
        Alert.alert('Login Failed', response.data.message || 'Invalid credentials.');
      }
    } catch (error) {
      console.error(error);
<<<<<<< HEAD
      Alert.alert('Login Error', 'An error occurred during login. Please try again later.');
=======
      Alert.alert(
        'Login Error',
        'An error occurred during login. Please try again later.'
      );
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
    } finally {
      setLoading(false);
    }
  };

  return (
<<<<<<< HEAD
  <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../assets/fv.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Card style={styles.card}>
          <Card.Content>
            <TextInput
              label="Username"
              value={username}
              onChangeText={setUsername}
              style={styles.input}
              mode="outlined"
              disabled={loading}
              returnKeyType="next"
            />

            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              mode="outlined"
              secureTextEntry
              disabled={loading}
              returnKeyType="done"
            />

            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.button}
              loading={loading}
              disabled={loading}
            >
              Login
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  </TouchableWithoutFeedback>
);
}
=======
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Image
        source={require('../assets/fv.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            mode="outlined"
            disabled={loading}
          />
          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            mode="outlined"
            secureTextEntry
            disabled={loading}
          />
          <Button
            mode="contained"
            onPress={handleLogin}
            style={styles.button}
            loading={loading}
            disabled={loading}
          >
            Login
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    padding: 10,
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 50,
  },
<<<<<<< HEAD
});
=======
});
>>>>>>> c8db735cdd9e183ab289877854c4facd2976364d
