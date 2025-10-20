// screens/ListOfStudents.js
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Sample student data
const studentsData = [
  { id: '1', name: 'Rahul Sharma', class: '10th',  },
  { id: '2', name: 'Anjali Verma', class: '9th',  },
  { id: '3', name: 'Karan Singh', class: '12th',  },
  { id: '4', name: 'Pooja Gupta', class: '11th',  },
];

const ListOfStudents = ({ navigation }) => {

  const renderStudentCard = ({ item }) => (
    <TouchableOpacity style={styles.card}>
    
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.class}>Class: {item.class}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List of Students</Text>
      <FlatList
        data={studentsData}
        keyExtractor={(item) => item.id}
        renderItem={renderStudentCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default ListOfStudents;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4b0f93ff',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  class: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
});
