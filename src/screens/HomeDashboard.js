import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import AddTeacherForm from './AddTeachers';
import ListOfStudents from './ListStudents';
import ListOfTeachers from './ListTeachers';
import ManageUsers from './ManageUsers';
import RevenueAnalytics from './RevenueAnalytics';
import FeeStructure from './FeeStructures';
import SpecialOffers from './SpecialOffers';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';


const { width } = Dimensions.get('window');
const cardWidth = (width - 45) / 2; // 2 cards per row with margin

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>

      {/* <Text style={styles.title}>Home Dashboard</Text> */}

      <View style={styles.grid}>

        {/* Add Teacher */}

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('AddTeacherForm')}>
      
          <Icon name="person-add" size={30} color="#f8efefff" style={{ marginRight: 8 }} />
          <Text style={styles.cardText}>Add Teacher</Text>
        </TouchableOpacity>

        {/* List of Teachers */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('ListOfTeachers')}>

          <Icon name="list" size={30} color="#f8efefff" style={{ marginRight: 8 }} />

          <Text style={styles.cardText}>List of Teachers</Text>
        </TouchableOpacity>

        {/* List of Students */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('ListOfStudents')}>
  
          <MaterialIcons name="list-alt" color="#f8efefff" size={30} />
          <Text style={styles.cardText}>List of Students</Text>
        </TouchableOpacity>

        {/* Analytics */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('RevenueAnalytics')}> 

      <Icon name="money" size={30} color="#d3c209ff" style={{ marginRight: 8 }} /> 

          <Text style={styles.cardText}>💰 Revenue </Text>
        </TouchableOpacity>

        {/* Manage */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('ManageUsers')}>

          <MaterialIcons name="manage-accounts" color="#f8efefff" size={30} />
          <Text style={styles.cardText}>Manage Users</Text>
        </TouchableOpacity>

        {/* Fee Structures */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('FeeStructure')}>

          <MaterialIcons name="menu-book" color="#f8efefff" size={30} />
          <Text style={styles.cardText}>Fee Structures</Text>
        </TouchableOpacity>

        {/* Special Offers */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('SpecialOffers')}>

          <MaterialIcons name="local-offer" color="#f8efefff" size={30} />  
          <Text style={styles.cardText}>Special Offers</Text>
        </TouchableOpacity>

        {/* More Courses */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4b0f93ff' }]}
          onPress={() => navigation.navigate('MoreCoursesScreen')}>

          <MaterialIcons name="more" color="#f8efefff" size={24} />
          <Text style={styles.cardText}>More Courses</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    marginTop:50,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 4, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 5,
  },
});

export default HomeScreen;
