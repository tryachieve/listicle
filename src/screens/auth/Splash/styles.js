// import { StyleSheet } from "react-native";

// export const styles = StyleSheet.create({
//   container: {
//     padding: 24,
//   },
//   image: {
//     width: '100%',
//     height: 200,
//   },
//   title: {
//     fontSize: 40,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   innerTitle: {
//     color: '#FCA34D',
//     textDecorationLine: 'underline',
//   },
// });

import { StyleSheet } from "react-native";
import { colors } from '../../../utils/colors';

export const styles = StyleSheet.create({
  container: {
    padding: 24,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  image: {
    width: '100%',
    height: 200,
    },
  titleContainer: {
    marginVertical: 54,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  innerTitle: {
    color: colors.orange,
    textDecorationLine: 'underline',
  },
  footerText: {
    // color: '#926F34',
    color: colors.black,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 30,
  },
});
