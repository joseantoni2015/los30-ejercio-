
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio22() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState<any[]>([]);
  const [contador, setContador] = useState(0);

  const calcular = () => {
    const valor = Number(numero);

    if (numero.trim() === '' || isNaN(valor)) {
      Alert.alert('Error', 'Ingrese un número válido');
      return;
    }

    if (valor === 0) {
      Alert.alert('Final del proceso', 'El proceso ha terminado.');
      setNumero('');
      return;
    }

    if (valor < 0) {
      Alert.alert(
        'Número no válido',
        'La raíz cuadrada real no existe para números negativos.'
      );
      return;
    }

    const cubo = Math.pow(valor, 3);
    const raiz = Math.round(Math.sqrt(valor) * 100) / 100;

    setContador(contador + 1);

    setResultado([
      {
        proceso: contador + 1,
        numero: valor,
        cubo,
        raiz,
      },
      ...resultado,
    ]);

    setNumero('');
  };

  const limpiar = () => {
    setResultado([]);
    setContador(0);
    setNumero('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicio 22</Text>
      <Text style={styles.subtitulo}>
        Cubo y raíz cuadrada de un número
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ingrese un número</Text>

        <TextInput
          style={styles.input}
          value={numero}
          onChangeText={setNumero}
          keyboardType="decimal-pad"
          placeholder="Escriba un número"
        />

        <TouchableOpacity style={styles.boton} onPress={calcular}>
          <Text style={styles.botonTexto}>Calcular</Text>
        </TouchableOpacity>

        <Text style={styles.nota}>
          Ingrese 0 para finalizar el proceso.
        </Text>
      </View>

      <Text style={styles.contador}>
        Procesos realizados: {contador}
      </Text>

      {resultado.map((item, index) => (
        <View style={styles.resultado} key={index}>
          <Text style={styles.proceso}>
            PROCESO Nº {item.proceso}
          </Text>
          <Text>Número ingresado: {item.numero}</Text>
          <Text>Cubo: {item.cubo}</Text>
          <Text>Raíz cuadrada: {item.raiz}</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.limpiar} onPress={limpiar}>
        <Text style={styles.botonTexto}>Limpiar resultados</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F3F6FA',
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitulo: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    fontSize: 17,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nota: {
    color: '#777',
    textAlign: 'center',
    marginTop: 12,
  },
  contador: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#173B70',
  },
  resultado: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
    gap: 7,
  },
  proceso: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B70',
    marginBottom: 5,
  },
  limpiar: {
    backgroundColor: '#D9534F',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
});
