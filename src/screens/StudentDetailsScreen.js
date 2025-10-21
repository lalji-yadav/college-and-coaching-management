import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const StudentDetailsScreen = () => {
  // Generate 1000 dummy students
  const students = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `Student ${i + 1}`,
    email: `student${i + 1}@example.com`,
    mobile: `98765${(10000 + i).toString().slice(-5)}`,
    course: `Course ${(i % 5) + 1}`, // Course 1 to 5
  }));

  const renderHeader = () => (
    <View style={[styles.row, styles.headerRow]}>
      <Text style={[styles.cell, styles.headerText, { flex: 0.5 }]}>ID</Text>
      <Text style={[styles.cell, styles.headerText]}>Name</Text>
      <Text style={[styles.cell, styles.headerText]}>Email</Text>
      <Text style={[styles.cell, styles.headerText]}>Mobile</Text>
      <Text style={[styles.cell, styles.headerText]}>Course</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, { flex: 0.5 }]}>{item.id}</Text>
      <Text style={styles.cell}>{item.name}</Text>
      <Text style={styles.cell}>{item.email}</Text>
      <Text style={styles.cell}>{item.mobile}</Text>
      <Text style={styles.cell}>{item.course}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Details (1000 Records)</Text>

      <View style={styles.tableContainer}>
        <FlatList
          data={students}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          stickyHeaderIndices={[0]} // Keep header fixed on top while scrolling
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1E293B',
    marginBottom: 10,
  },
  tableContainer: {
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    overflow: 'hidden',
  },
  headerRow: {
    backgroundColor: '#1E90FF',
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    color: '#111827',
  },
});

export default StudentDetailsScreen;
