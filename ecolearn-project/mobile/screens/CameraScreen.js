// screens/CameraScreen.js
import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const cameraRef = useRef(null);

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Location permission is required for challenge verification');
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const photo = await cameraRef.current.takePictureAsync();
        
        // Upload photo and location for verification
        await uploadEvidence(photo.uri, location.coords);
        
        Alert.alert('Success', 'Challenge evidence submitted for verification!');
      } catch (error) {
        Alert.alert('Error', 'Failed to take picture');
      }
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Camera style={{ flex: 1 }} type={type} ref={cameraRef}>
        <View style={{ flex: 1, backgroundColor: 'transparent', justifyContent: 'flex-end' }}>
          <TouchableOpacity
            style={{
              alignSelf: 'center',
              alignItems: 'center',
              marginBottom: 30,
            }}
            onPress={takePicture}
          >
            <View
              style={{
                borderWidth: 2,
                borderColor: 'white',
                borderRadius: 50,
                height: 70,
                width: 70,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  borderWidth: 2,
                  borderColor: 'white',
                  borderRadius: 50,
                  height: 60,
                  width: 60,
                  backgroundColor: 'white',
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
      </Camera>
    </View>
  );
}
