import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  const [numeroInput, setNumeroInput] = useState('');
  const [resultado, setResultado] = useState<{
    numero: number;
    factorial: number;
  } | null>(null);
  const [error, setError] = useState('');

  const calcularFactorial = () => {
    const numero = parseInt(numeroInput);

    // Limpiar estados previos
    setError('');
    setResultado(null);

    // Validar que sea un número entero válido y no negativo
    if (isNaN(numero)) {
      setError('Por favor, ingrese un número entero válido.');
      return;
    }

    if (numero < 0) {
      setError('El factorial no está definido para números negativos.');
      return;
    }

    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
      factorial = factorial * i;
    }

    setResultado({
      numero: numero,
      factorial: factorial,
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Factorial</Text>

      <Text style={styles.label}>Ingresar número:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 5"
        value={numeroInput}
        onChangeText={setNumeroInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularFactorial}>
        <Text style={styles.textoBoton}>Calcular Factorial</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

      {resultado !== null && (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoSubtitulo}>Factorial:</Text>
          <Text style={styles.textoResultado}>{resultado.numero}! = {resultado.factorial}</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    padding: 25,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#444',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#e83e8c',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cajaResultado: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    alignItems: 'center',
  },
  textoSubtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 5,
  },
  textoResultado: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  cajaError: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#f8d7da',
    borderRadius: 8,
  },
  textoError: {
    fontSize: 16,
    color: '#721c24',
    textAlign: 'center',
  },
});