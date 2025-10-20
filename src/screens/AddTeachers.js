import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// Validation schema
const teacherSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().matches(/^[0-9]{10}$/, 'Phone must be 10 digits').required('Phone is required'),
  subject: yup.string().required('Subject is required'),
  salary: yup.string().required('Salary is required'),
});

const AddTeacherForm = () => {
  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(teacherSchema),
  });

  const onSubmit = (data) => {
    Alert.alert('Success', `Teacher Added:\nName: ${data.name}\nEmail: ${data.email}`);
    reset();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>


      {/* <Text style={styles.title}>Add Teacher</Text> */}

      {/* Name */}
      <Text style={styles.label}>Name</Text>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.name && styles.errorInput]}
            placeholder="Enter teacher name"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.email && styles.errorInput]}
            placeholder="Enter email"
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
          />
        )}
      />
      {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

      {/* Phone */}
      <Text style={styles.label}>Phone</Text>
      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.phone && styles.errorInput]}
            placeholder="Enter phone number"
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
          />
        )}
      />
      {errors.phone && <Text style={styles.errorText}>{errors.phone.message}</Text>}

      {/* Subject */}
      <Text style={styles.label}>Subject</Text>
      <Controller
        control={control}
        name="subject"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.subject && styles.errorInput]}
            placeholder="Enter subject"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.subject && <Text style={styles.errorText}>{errors.subject.message}</Text>}

      {/* Salary */}
      <Text style={styles.label}>Salary</Text>
      <Controller
        control={control}
        name="salary"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.subject && styles.errorInput]}
            placeholder="Enter Salary"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.salary && <Text style={styles.errorText}>{errors.salary.message}</Text>}

      {/* Submit */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Add Teacher</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center',
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontSize: 14,
    color: '#4b0f93ff',
  },
  input: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dcdde1',
    backgroundColor: '#fff',
  },
  errorInput: {
    borderColor: '#e74c3c',
  },
  errorText: {
    color: '#e74c3c',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#4b0f93ff',
    padding: 15,
    marginTop: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default AddTeacherForm;
