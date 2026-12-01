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
  const [resultado, setResultado] = useState<number | null>(null);
  const [error, setError] = useState('');

  const calcularSumaDigitos = () => {
    let numero = parseInt(numeroInput);

    // Limpiar estados previos
    setError('');
    setResultado(null);

    // Validar que sea un número entero válido
    if (isNaN(numero)) {
      setError('Por favor, ingrese un número entero válido.');
      return;
    }

    // Manejar números negativos convirtiéndolos a positivos para la suma de dígitos
    numero = Math.abs(numero);

    let suma = 0;
    let temp = numero;

    // Lógica del do-while adaptada a JavaScript
    do {
      let residuo = temp % 10;
      suma = suma + residuo;
      temp = Math.floor((temp - residuo) / 10);
    } while (temp !== 0);

    setResultado(suma);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Suma de Dígitos</Text>

      <Text style={styles.label}>Ingresar un número:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 1234"
        value={numeroInput}
        onChangeText={setNumeroInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularSumaDigitos}>
        <Text style={styles.textoBoton}>Calcular Suma</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

      {resultado !== null && (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoResultado}>La suma de los dígitos es: {resultado}</Text>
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
    backgroundColor: '#fd7e14',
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
  textoResultado: {
    fontSize: 18,
    fontWeight: '600',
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