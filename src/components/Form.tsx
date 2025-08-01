import React from 'react';
import { View, TextInput, Text } from 'react-native';

import { styles } from '../styles/FormStyles';

export function Form() {
  return (
    <View style={styles.form}>

      <TextInput
        style={styles.input}
        placeholder='Text'
      />

      <Text style={styles.midText}>Label</Text>

      <TextInput
        style={styles.input}
        placeholder='Text'
      />

      <Text style={styles.smallText}>This is your hint</Text>

      <TextInput 
        style={[styles.input, styles.biggerInput]} 
        placeholder='Your text here...'
        multiline={true}
      />

      <Text style={styles.midText}>Label</Text>

      <TextInput 
        style={[styles.input, styles.biggerInput]} 
        placeholder='Your text here...'
        multiline={true}
      />
      <Text style={styles.smallText}>This is your hint</Text>
      
    </View>
  );
}