
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function Ejercicio23() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultados, setResultados] = useState<string[]>([]);
  const [proceso, setProceso] = useState(0);

  const calcular = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);

    if (num1.trim() === '' || isNaN(n1)) {
      Alert.alert('Error', 'Ingrese un primer número válido');
      return;
    }

    if (n1 === 0) {
      Alert.alert('Proceso finalizado', 'El primer número es cero.');
      setNum1('');
      setNum2('');
      return;
    }

    if (num2.trim() === '' || isNaN(n2)) {
      Alert.alert('Error', 'Ingrese un segundo número válido');
      return;
    }

    const suma = n1 + n2;
    const resta = n1 - n2;
    const multiplicacion = n1 * n2;
    const division = n2 !== 0
      ? (n1 / n2).toFixed(2)
      : 'No se puede dividir entre cero';

    const nuevoProceso = proceso + 1;

    const resultado = 
      `PROCESO Nº ${nuevoProceso}\n` +
      `Primer número: ${n1}\n` +
      `Segundo número: ${n2}\n\n` +
      `Suma: ${suma}\n` +
      `Resta: ${resta}\n` +
      `Multiplicación: ${multiplicacion}\n` +
      `División: ${division}`;

    setResultados(prev => [resultado, ...prev]);
    setProceso(nuevoProceso);
    setNum1('');
    setNum2('');
  };

  const finalizar = () => {
    setNum1('0');
    setNum2('');
    Alert.alert('Final del proceso', 'El proceso ha finalizado.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicio 23</Text>
      <Text style={styles.subtitulo}>
        Suma, resta, multiplicación y división
      </Text>

      <View style={styles.card}>
        <Text style={styles.etiqueta}>Primer número</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese el primer número"
          keyboardType="decimal-pad"
          value={num1}
          onChangeText={setNum1}
        />

        <Text style={styles.etiqueta}>Segundo número</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese el segundo número"
          keyboardType="decimal-pad"
          value={num2}
          onChangeText={setNum2}
        />

        <TouchableOpacity style={styles.boton} onPress={calcular}>
          <Text style={styles.textoBoton}>Calcular operaciones</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonFinal} onPress={finalizar}>
          <Text style={styles.textoBoton}>Finalizar proceso</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.contador}>
        Procesos realizados: {proceso}
      </Text>

      {resultados.map((resultado, index) => (
        <View style={styles.resultado} key={index}>
          <Text style={styles.textoResultado}>{resultado}</Text>
        </View>
      ))}

      {resultados.length === 0 && (
        <Text style={styles.vacio}>
          Los resultados aparecerán aquí.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F3F6FA',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    elevation: 4,
  },
  etiqueta: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 9,
    padding: 12,
    marginBottom: 18,
    backgroundColor: '#FAFAFA',
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonFinal: {
    backgroundColor: '#C0392B',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  contador: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#173B70',
  },
  resultado: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  textoResultado: {
    fontSize: 15,
    lineHeight: 25,
    color: '#333',
  },
  vacio: {
    textAlign: 'center',
    color: '#888',
    marginTop: 15,
  },
});
