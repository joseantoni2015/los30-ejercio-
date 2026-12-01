
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio28() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState('');

  const calcularSuma = () => {
    const n = Number(numero);

    if (numero.trim() === '' || !Number.isInteger(n)) {
      setMensaje('Ingrese un número entero válido.');
      setResultado(null);
      return;
    }

    if (n < 8) {
      setMensaje('Error: el número ingresado es menor a 8.');
      setResultado(null);
      return;
    }

    let suma = 0;

    for (let x = 8; x <= n; x++) {
      suma = suma + x;
    }

    setResultado(suma);
    setMensaje('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicio 28</Text>

      <Text style={styles.subtitulo}>
        Suma de números enteros desde el 8
      </Text>

      <Text style={styles.descripcion}>
        Ingresa el número final para calcular la suma desde 8 hasta N.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese el número enésimo"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={calcularSuma}
      >
        <Text style={styles.textoBoton}>Calcular suma</Text>
      </TouchableOpacity>

      {mensaje !== '' && (
        <Text style={styles.error}>{mensaje}</Text>
      )}

      {resultado !== null && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>
            Resultado de la suma
          </Text>
          <Text style={styles.resultadoNumero}>
            {resultado.toLocaleString('es-DO')}
          </Text>
          <Text style={styles.descripcion}>
            Suma desde 8 hasta {numero}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    justifyContent: 'center',
    backgroundColor: '#F4F6FA',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },
  descripcion: {
    fontSize: 15,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  resultado: {
    backgroundColor: '#FFF',
    padding: 25,
    borderRadius: 12,
    marginTop: 25,
    alignItems: 'center',
  },
  resultadoTitulo: {
    fontSize: 17,
    color: '#333',
    fontWeight: '600',
  },
  resultadoNumero: {
    fontSize: 32,
    color: '#173B70',
    fontWeight: 'bold',
    marginVertical: 12,
  },
});
