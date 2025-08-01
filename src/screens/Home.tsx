import React, { useState } from "react";
import { View, Text, Alert, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { styles } from '../styles/HomeStyles';
import batLogo from '../../assets/batLogo.png';
import { Form } from '../components/Form';

export default function Home() {

  const [isFormShown, showForm] = useState<boolean>(false)
  const [title, setTitle] = useState<string>('Bat Signal Form')

  return (
    <View style={isFormShown ? styles.appContainerWithForm : styles.appContainer}>

      <Image
        style={isFormShown ? styles.smallImageContainer : styles.imageContainer}
        source={batLogo}
      />

      <View style={[styles.formContainer, isFormShown ? styles.displayFlex : styles.displayNone]}>
        <Form/>
      </View>
      
      <Text style={styles.button} onPress={() => {
        showForm(!isFormShown)
        if(isFormShown) {
          setTitle('Bat Signal Form')
          Alert.alert('Bat Signal sent!', 'Batman should be here soon.', [{text: 'OK'}])
        } else {
          setTitle('Send')
        }
      }}>
        {title}
      </Text>

      <StatusBar style="auto" />

    </View>
  )
}