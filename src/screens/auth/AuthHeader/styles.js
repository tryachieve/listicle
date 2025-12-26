// import { StyleSheet } from 'react-native';
// import { colors } from '../../../utils/colors';

// export const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   image: {
//     width: 18,
//     height: 18,
//   },
//   title: {
//     color: colors.blue,
//     fontSize: 26,
//     fontWeight: '500',
//     paddingHorizontal: 16,
//   },
// });

// Su alti chatgpt iphone style icin uretti 
import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  left: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  center: {
    flex: 1,
    alignItems: 'center',
  },

  right: {
    width: 40, // left ile aynı → title tam ortalanır
  },

  image: {
    width: 18,
    height: 18,
    marginLeft: 8, // 👈 optik denge
    transform: [{ translateX: 8 }], // 👈 OPTİK DENGE
    
  },

  title: {
    fontSize: 26,
    fontWeight: '500',
    color: colors.blue,
  },
});
