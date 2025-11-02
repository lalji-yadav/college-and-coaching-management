import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
// import StudentDetailsScreen from './StudentDetailsScreen';
// import StudentDashboard from './StudentDashboard';



function Offline({ navigation }) {

  const [name, setName] = useState('');

  const handleSubmit = () => {
    console.log('Name:', name);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.cardText}> Add Offline Course </Text>
      <View>

        <TextInput
          style={styles.input}
          placeholder="Enter course name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course duration"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Total fee"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Total fee one time payment"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course total test"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course other details"
          value={name}
          onChangeText={setName}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.cardText}> Offline Course list </Text>


    </View>
  );
}



function Online() {

  const [name, setName] = useState('');

  const handleSubmit = () => {
    console.log('Name:', name);
  };
  
  return (
    <View style={styles.screenContainer}>

      <Text style={styles.cardText}> Add Online Course </Text>
      <View>

        <TextInput
          style={styles.input}
          placeholder="Enter course name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course type"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course description"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course duration"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course prise"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course isActive"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course other"
          value={name}
          onChangeText={setName}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.cardText}> Online Course list </Text>





    </View>
  );
}

const Tab = createMaterialTopTabNavigator();

export default function AddCourse({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      {/* 👉 Text above the top tabs */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Total Courses 📚</Text>
        {/* <Text style={styles.headerText}>Explore All Exams At Divine</Text>
        <Text style={styles.subtitle}>Choose your class or exam preparation</Text> */}

      </View>

      {/* 👉 Top Tabs Below */}
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4b0f93ff',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
          tabBarIndicatorStyle: { backgroundColor: '#4b0f93ff' },
        }}
      >

        <Tab.Screen name="Online" component={Online} />
        <Tab.Screen name="Offline" component={Offline} />
        
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    //alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#4b0f93ff',
    alignItems: 'left',
  },
  screenContainer: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  grid: {
    // flexDirection: 'row',
    // justifyContent: 'space-around',
    // marginTop: 20,
    // paddingHorizontal: 10,
  },
  card: {
    width: '90%',
    height: 45,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#f9f9f9',
    marginVertical: 4,
    marginHorizontal: 20,
    borderColor: '#4b0f93ff'
  },
  cardText: {
    color: '#4b0f93ff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginLeft:15
  },
  subtitle: {
    color: '#4b0f93ff',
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

