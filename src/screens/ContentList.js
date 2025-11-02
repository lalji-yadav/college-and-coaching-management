import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

function Offline() {
  return <View style={styles.screenContainer} />;
}

function Online() {

  const [name, setName] = useState('');
    
      const handleSubmit = () => {
        console.log('Name:', name);
      };



  return (
  // <View style={styles.screenContainer} />

  <View style={styles.screenContainer}>
  
        <Text style={styles.cardText}> Add video content in subject </Text>
              <View>
        
                <TextInput
                  style={styles.input}
                  placeholder="Enter course id from dropdown"
                  value={name}
                  onChangeText={setName}
                />
        
                <TextInput
                  style={styles.input}
                  placeholder="Enter subject id from dropdown"
                  value={name}
                  onChangeText={setName}
                />
        
                <TextInput
                  style={styles.input}
                  placeholder="Enter video content title"
                  value={name}
                  onChangeText={setName}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Enter content type video/pdf/quiz"
                  value={name}
                  onChangeText={setName}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Enter content is isFree"
                  value={name}
                  onChangeText={setName}
                />
        
                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                  <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
        
              </View>
        
              <Text style={styles.cardText}> List of video content of subject </Text>
  
        
  
      </View>

);
  
}

const Tab = createMaterialTopTabNavigator();

function ContentList() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4b0f93',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
          tabBarIndicatorStyle: { backgroundColor: '#4b0f93' },
        }}
      >
        <Tab.Screen name="Online" component={Online} />
        <Tab.Screen name="Offline" component={Offline} />
        
      </Tab.Navigator>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f7f9fc',
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
   cardText: {
    color: '#4b0f93ff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginLeft:15
  },




  input: {
    width: '80',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 6,
    marginHorizontal: 20,
    marginBottom: 0,
    marginTop: 10
  },
  button: {
    backgroundColor: '#4b0f93ff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    width: '50%',
    marginHorizontal: 80,
    marginTop: 20
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center'
  },

});

export default ContentList;

