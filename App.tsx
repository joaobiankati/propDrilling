import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, StyleSheet, Text, View } from 'react-native';

type RootStackParamList = {
  TelaInicial: undefined;
  TelaSecundaria: { mensagem: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function firstScreen({ navigation }: any) {
  const mensagem = "Teste";

  return (
    <View style={styles.container}>
      <Text>Tela Inicial</Text>
      <Button
        title="Ir para Segunda Tela"
        onPress={() => navigation.navigate('TelaSecundaria', { mensagem })}
      />
    </View>
  );
}

function secondScreen({ route }: any) {
  const { mensagem } = route.params;

  return (
    <View style={styles.container}>
      <Text>Tela Secundária</Text>
      <Text>Mensagem recebida: {mensagem}</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="TelaInicial" component={firstScreen} />
        <Stack.Screen name="TelaSecundaria" component={secondScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
