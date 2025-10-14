import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import AddTeacherForm from './AddTeachers';
import ListOfStudents from './ListStudents';
import ListOfTeachers from './ListTeachers';
import ManageUsers from './ManageUsers';
import RevenueAnalytics from './RevenueAnalytics';
import FeeStructure from './FeeStructures';
import SpecialOffers from './SpecialOffers';


const { width } = Dimensions.get('window');
const cardWidth = (width - 45) / 2; // 2 cards per row with margin

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Home Dashboard</Text>

      <View style={styles.grid}>
        {/* Add Teacher */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#1E90FF' }]}
          onPress={() => navigation.navigate('AddTeacherForm')}
        >
          <Text style={styles.cardText}>Add Teacher</Text>
        </TouchableOpacity>

        {/* List of Teachers */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#32CD32' }]}
          onPress={() => navigation.navigate('ListOfTeachers')}
        >
          <Text style={styles.cardText}>List of Teachers</Text>
        </TouchableOpacity>

        {/* List of Students */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FF8C00' }]}
          onPress={() => navigation.navigate('ListOfStudents')}
        >
          <Text style={styles.cardText}>List of Students</Text>
        </TouchableOpacity>

        {/* Analytics */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#8A2BE2' }]}
          onPress={() => navigation.navigate('RevenueAnalytics')}
        >
          <Text style={styles.cardText}>Revenue Analytics</Text>
        </TouchableOpacity>

        {/* Manage */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#20B2AA' }]}
          onPress={() => navigation.navigate('ManageUsers')}
        >
          <Text style={styles.cardText}>Manage Users</Text>
        </TouchableOpacity>

        {/* Fee Structures */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FF1493' }]}
          onPress={() => navigation.navigate('FeeStructure')}
        >
          <Text style={styles.cardText}>Fee Structures</Text>
        </TouchableOpacity>

        {/* Special Offers */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FF4500' }]}
          onPress={() => navigation.navigate('SpecialOffers')}
        >
          <Text style={styles.cardText}>Special Offers</Text>
        </TouchableOpacity>

        {/* More Courses */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#00CED1' }]}
          onPress={() => navigation.navigate('MoreCoursesScreen')}
        >
          <Text style={styles.cardText}>More Courses</Text>
        </TouchableOpacity>

        {/* Others */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#708090' }]}
          onPress={() => navigation.navigate('OthersScreen')}
        >
          <Text style={styles.cardText}>Others</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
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
