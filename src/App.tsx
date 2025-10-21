import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import HomeDashboard from './screens/HomeDashboard';
import AddTeacherForm from './screens/AddTeachers';
import ListOfTeachers from './screens/ListTeachers';
import ListOfStudents from './screens/ListStudents';
import ManageUsers from './screens/ManageUsers';
import RevenueAnalytics from './screens/RevenueAnalytics';
import FeeStructure from './screens/FeeStructures';
import SpecialOffers from './screens/SpecialOffers';
import ForgotPasswordScreen from './screens/ForgotPassword';
import StudentDetailsScreen from './screens/StudentDetailsScreen';




const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeDashboard}
          options={{ title: 'Home Dashboard' }}
        />

        <Stack.Screen
          name="AddTeacherForm"
          component={AddTeacherForm}
          options={{ title: 'Add Teacher' }}
        />

        <Stack.Screen
          name="ListOfTeachers"
          component={ListOfTeachers}
          options={{ title: 'Teachers' }}
        />

        <Stack.Screen
          name="ListOfStudents"
          component={ListOfStudents}
          options={{ title: 'Students' }}
        />

        <Stack.Screen
          name="ManageUsers"
          component={ManageUsers}
          options={{ title: 'Manage Users' }}
        />

        <Stack.Screen
          name="RevenueAnalytics"
          component={RevenueAnalytics}
          options={{ title: 'Revenue Analytics' }}
        />

        <Stack.Screen
          name="FeeStructure"
          component={FeeStructure}
          options={{ title: 'Fee Structure' }}
        />

        <Stack.Screen
          name="SpecialOffers"
          component={SpecialOffers}
          options={{ title: 'Special Offers' }}
        />

        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
          options={{ title: 'Forgot Password' }}
        />

        <Stack.Screen
          name="StudentDetailsScreen"
          component={StudentDetailsScreen}
          options={{ title: 'Student Details' }}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
