import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
// import StudentDetailsScreen from './StudentDetailsScreen';
// import StudentDashboard from './StudentDashboard';
import { createOfflineCourseData, createOnlineCourseData, getAllOfflineCoursesData } from '../services/courses.service';


function Offline({ navigation }) {

  const [offlineCourses, setOfflineCourses] = useState([]);

  const [courseName, setcourseName] = useState('');
  const [courseDuration, setcourseDuration] = useState('');
  const [totalFee, settotalFee] = useState('');
  const [oneTimePaymentFee, setoneTimePaymentFee] = useState('');
  const [courseTotalTest, setcourseTotalTest] = useState('');
  const [courseIsActive, setcourseIsActive] = useState('');

  useEffect(() => {
    findCreateOfflineCourse()
  }, []);

  const findCreateOfflineCourse = async () =>{
    console.log('find findCreateOfflineCourse')

    try {
      const data = await getAllOfflineCoursesData();
      setCourses(data);
    } catch (err) {
      console.log('Error loading offline courses:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateOfflineCourse = async () => {
    try {

      if (courseName === '' || courseDuration === '' || totalFee === '' || oneTimePaymentFee === '' ||
        courseTotalTest === '' || courseIsActive === ''
      ) {
        Alert.alert('Error', 'Please enter every field data');
      } else {

        let data = await createOfflineCourseData(courseName, courseDuration, totalFee, oneTimePaymentFee, courseTotalTest, courseIsActive)


        Alert.alert('Success', 'Offline course has been created successfully');
        console.log('Offline course created:', data);

        // ✅ Reset form fields
        setcourseName('');
        setcourseDuration('');
        settotalFee('');
        setoneTimePaymentFee('');
        setcourseTotalTest('');
        setcourseIsActive('');
      }

    } catch (err) {

      console.log('createOfflineCourse error:', err);
      Alert.alert('Error', 'Something went wrong while creating course');

    }
  };



  return (
    <View style={styles.container}>

      <Text style={styles.cardText}> Add Offline Course </Text>
      <View>

        <TextInput
          style={styles.input}
          placeholder="Enter course name"
          value={courseName}
          onChangeText={setcourseName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course duration"
          value={courseDuration}
          onChangeText={setcourseDuration}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Total fee"
          value={totalFee}
          onChangeText={settotalFee}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Total fee one time payment"
          value={oneTimePaymentFee}
          onChangeText={setoneTimePaymentFee}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course total test"
          value={courseTotalTest}
          onChangeText={setcourseTotalTest}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course isActive"
          value={courseIsActive}
          onChangeText={setcourseIsActive}
        />

        <TouchableOpacity style={styles.button} onPress={handleCreateOfflineCourse}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

      </View>


      <TouchableOpacity style={styles.button} onPress={findCreateOfflineCourse}>
          <Text style={styles.buttonText}> Offline Course list </Text>
      </TouchableOpacity>

      <Text style={styles.cardText}> Offline Course list </Text>


    </View>
  );
}



function Online() {

  const [courseName, setcourseName] = useState('');
  const [courseType, setcourseType] = useState('');
  const [courseDescription, setcourseDescription] = useState('');
  const [courseDuration, setcourseDuration] = useState('');
  const [coursePrice, setcoursePrice] = useState('');
  const [courseIsActive, setcourseIsActive] = useState('');

  const handleCreateOnlineCourse = async () => {
    try {

      if (courseName === '' || courseType === '' || courseDescription === '' || courseDuration === '' ||
        coursePrice === '' || courseIsActive === ''
      ) {
        Alert.alert('Error', 'Please enter every field');
      } else {

        console.log("online form data--->", courseName, coursePrice, courseIsActive)

        let data = await createOnlineCourseData(courseName, courseType, courseDescription, courseDuration,
          coursePrice, courseIsActive)

        Alert.alert('Success', 'Online course has been created successfully');
        console.log('Online course created:', data);

        // ✅ Reset form fields
        setcourseName('');
        setcourseType('');
        setcourseDescription('');
        setcourseDuration('');
        setcoursePrice('');
        setcourseIsActive('');

      }

    } catch (err) {

      console.log('handleCreateOnlineCourse error:', err);
      Alert.alert('Error', 'Something went wrong while creating course');

    }
  };

  return (
    <View style={styles.screenContainer}>

      <Text style={styles.cardText}> Add Online Course </Text>
      <View>

        <TextInput
          style={styles.input}
          placeholder="Enter course name"
          value={courseName}
          onChangeText={setcourseName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course type"
          value={courseType}
          onChangeText={setcourseType}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course description"
          value={courseDescription}
          onChangeText={setcourseDescription}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course duration"
          value={courseDuration}
          onChangeText={setcourseDuration}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course Prise"
          value={coursePrice}
          onChangeText={setcoursePrice}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Enter course isActive"
          value={courseIsActive}
          onChangeText={setcourseIsActive}
        />

        <TouchableOpacity style={styles.button} onPress={handleCreateOnlineCourse}>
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
    marginLeft: 15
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

