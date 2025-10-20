// screens/ListOfStudents.js
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const ListOfStudents = ({ navigation }) => {


  return (
    <View style={styles.container}>
      <Text style={styles.title}>List of Students</Text>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in 9th: 1000</Text>

      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in 10th: 1000</Text>

      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in 11th: 1000</Text>

      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in 12th: 1000</Text>

      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in NEET: 1000</Text>

      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.title}>Total Students in JEE: 1000</Text>

      </TouchableOpacity>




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
    fontSize: 18,
    fontWeight: '500',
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
