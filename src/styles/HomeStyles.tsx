import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#C1C1C1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appContainerWithForm: {
    flex: 1,
    backgroundColor: '#C1C1C1',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  imageContainer: {
    width:300,
  },
  smallImageContainer: {
    width: 150,
    resizeMode:'contain',
    alignSelf:'flex-start',
    marginLeft:24
  },
  button: {
    fontSize:32,
    width:'90%',
    color:'#cfca3cff',
    backgroundColor:'#444444',
    borderRadius:12,
    padding:16,
    marginTop:16,
    textAlign:'center',
    fontWeight:'bold'
  },
  formContainer: {
    width:'100%'
  },
  displayNone: {
    display:'none'
  },
  displayFlex: {
    display:'flex'
  }
});