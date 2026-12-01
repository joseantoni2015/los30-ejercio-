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
  const [montoInput, setMontoInput] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState('');

  const calcularDescuento = () => {
    const monto = parseFloat(montoInput);

    // Limpiar estados previos
    setError('');
    setResultado(null);

    // Validar que sea un número válido
    if (isNaN(monto)) {
      setError('Por favor, ingrese un valor numérico válido.');
      return;
    }

    let descuento = 0;

    if (monto > 100) {
      descuento = monto * 0.1;
      setResultado(`El monto ${monto.toFixed(2)} tiene un descuento de: $${descuento.toFixed(2)}`);
    } else if (monto <= 100 && monto > 0) {
      descuento = monto * 0.2;
      setResultado(`El monto ${monto.toFixed(2)} tiene un descuento de: $${descuento.toFixed(2)}`);
    } else {
      setError('Error: El monto no puede ser negativo o cero.');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Descuento por Monto</Text>

      <Text style={styles.label}>Ingrese el monto:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 150"
        value={montoInput}
        onChangeText={setMontoInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularDescuento}>
        <Text style={styles.textoBoton}>Calcular Descuento</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

      {resultado && (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoResultado}>{resultado}</Text>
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
    backgroundColor: '#ffc107',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBoton: {
    color: '#333',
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
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    textAlign: 'center',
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