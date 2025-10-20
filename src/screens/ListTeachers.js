import React, { useState } from 'react';
import {View,Text,FlatList,StyleSheet,TouchableOpacity,Modal,TextInput,
  Alert,Dimensions,ScrollView} from 'react-native';

const { width } = Dimensions.get('window');

const initialTeachers = [
  { id: '1', name: 'Ramesh Kumar', email: 'ramesh@gmail.com', phone: '9876543210', subject: 'Math', salary: '35000' },
  { id: '2', name: 'Sita Sharma', email: 'sita@gmail.com', phone: '9812345678', subject: 'English', salary: '32000' },
  { id: '3', name: 'Amit Singh', email: 'amit@gmail.com', phone: '9123456780', subject: 'Science', salary: '40000' },
  { id: '4', name: 'Priya Yadav', email: 'priya@gmail.com', phone: '9001122334', subject: 'History', salary: '30000' },
];

const ListOfTeachers = () => {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Editable Fields
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editSubject, setEditSubject] = useState('');
  const [editSalary, setEditSalary] = useState('');

  const openModal = (teacher) => {
    setSelectedTeacher(teacher);
    setEditName(teacher.name);
    setEditEmail(teacher.email);
    setEditPhone(teacher.phone);
    setEditSubject(teacher.subject);
    setEditSalary(teacher.salary);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!editName.trim() || !editEmail.trim() || !editPhone.trim() || !editSubject.trim() || !editSalary.trim()) {
      Alert.alert('Validation', 'Please fill all fields before saving.');
      return;
    }

    setTeachers((prev) =>
      prev.map((t) =>
        t.id === selectedTeacher.id
          ? { ...t, name: editName, email: editEmail, phone: editPhone, subject: editSubject, salary: editSalary }
          : t
      )
    );
    setModalVisible(false);
  };

  const handleDelete = () => {
    Alert.alert('Delete Teacher', 'Are you sure you want to delete this teacher?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setTeachers((prev) => prev.filter((t) => t.id !== selectedTeacher.id));
          setModalVisible(false);
        },
      },
    ]);
  };

  const renderTeacherCard = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => openModal(item)}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.detail}>📧 {item.email}</Text>
        <Text style={styles.detail}>📞 {item.phone}</Text>
        <Text style={styles.detail}>📘 Subject: {item.subject}</Text>
        <Text style={styles.detail}>💰 Salary: ₹{item.salary}</Text>
      </View>
      <Text style={styles.editText}>Edit</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List of Teachers</Text>

      <FlatList
        data={teachers}
        keyExtractor={(item) => item.id}
        renderItem={renderTeacherCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* Edit/Delete Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>Edit Teacher</Text>

              <TextInput
                value={editName}
                onChangeText={setEditName}
                placeholder="Enter Name"
                style={styles.input}
              />
              <TextInput
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder="Enter Email"
                keyboardType="email-address"
                style={styles.input}
              />
              <TextInput
                value={editPhone}
                onChangeText={setEditPhone}
                placeholder="Enter Phone"
                keyboardType="number-pad"
                style={styles.input}
              />
              <TextInput
                value={editSubject}
                onChangeText={setEditSubject}
                placeholder="Enter Subject"
                style={styles.input}
              />
              <TextInput
                value={editSalary}
                onChangeText={setEditSalary}
                placeholder="Enter Salary"
                keyboardType="numeric"
                style={styles.input}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
                  <Text style={styles.buttonText}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4b0f93ff',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  detail: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  editText: {
    color: '#4b0f93ff',
    fontWeight: 'bold',
    alignSelf: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4b0f93ff',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  saveButton: {
    backgroundColor: '#4b0f93ff',
  },
  deleteButton: {
    backgroundColor: '#FF6347',
  },
  cancelButton: {
    backgroundColor: '#808080',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
