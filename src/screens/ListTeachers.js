// screens/ListOfTeachers.js
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const teachersData = [
  { id: '1', name: 'Ramesh Kumar', subject: 'Math', avatar: 'https://i.pravatar.cc/100?img=1' },
  { id: '2', name: 'Sita Sharma', subject: 'English', avatar: 'https://i.pravatar.cc/100?img=2' },
  { id: '3', name: 'Amit Singh', subject: 'Science', avatar: 'https://i.pravatar.cc/100?img=3' },
  { id: '4', name: 'Priya Yadav', subject: 'History', avatar: 'https://i.pravatar.cc/100?img=4' },
];

const ListOfTeachers = ({ navigation }) => {

  const renderTeacherCard = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.subject}>{item.subject}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List of Teachers</Text>
      <FlatList
        data={teachersData}
        keyExtractor={(item) => item.id}
        renderItem={renderTeacherCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default ListOfTeachers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E90FF',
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
  subject: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
});
