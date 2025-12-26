import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import AuthHeader from '../AuthHeader';
const Signup = () => {
  return (
    <View style={styles.container}>
      <AuthHeader title="Sign Up" onBackPress={() => {}} />
    </View>
  );
};

export default Signup;
