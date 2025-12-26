// import React from 'react';
// import { Pressable, Text, Image, View } from 'react-native';
// import { styles } from './styles';

// const AuthHeader = ({ title, onBackPress }) => {
//   return (
//     <View style={styles.container}>
//       <Pressable hitSlop={20} onPress={onBackPress}>
//         <Image
//           style={styles.image}
//           source={require('../../../assets/auth_back.png')}
//         />
//       </Pressable>

//       <Text style={styles.title}>{title}</Text>
//     </View>
//   );
// };

// export default AuthHeader;
// su alti chatgpt iphone style icin uretti
import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { styles } from './styles';

const AuthHeader = ({ title, onBackPress }) => {
  return (
    <View style={styles.container}>
      {/* LEFT */}
      <Pressable hitSlop={20} onPress={onBackPress} style={styles.left}>
        <Image
          style={styles.image}
          source={require('../../../assets/auth_back.png')}
        />
      </Pressable>

      {/* CENTER */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* RIGHT (boş, denge için) */}
      <View style={styles.right} />
    </View>
  );
};

export default AuthHeader;
