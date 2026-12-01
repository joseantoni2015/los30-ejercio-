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

type Resultado = {
  descuento: string;
  sueldoNeto: string;
};

export default function App() {
  const [sueldoInput, setSueldoInput] = useState('');
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [error, setError] = useState('');

  const calcularDescuento = () => {
    const sueldo = parseFloat(sueldoInput);

    // Limpiar estados previos
    setError('');
    setResultado(null);

    // Validar que sea un número válido
    if (isNaN(sueldo)) {
      setError('Por favor, ingrese un valor numérico válido.');
      return;
    }

    let descuento = 0;
    let sueldoNeto = 0;

    if (sueldo <= 1000 && sueldo >= 0) {
      descuento = sueldo * 0.1;
      sueldoNeto = sueldo - descuento;
    } else if (sueldo <= 2000 && sueldo > 1000) {
      descuento = (sueldo - 1000) * 0.05 + (1000 * 0.1);
      sueldoNeto = sueldo - descuento;
    } else if (sueldo > 2000) {
      descuento = (sueldo - 2000) * 0.03 + (1000 * 0.05) + (1000 * 0.10);
      sueldoNeto = sueldo - descuento;
    } else {
      setError('Error: El sueldo no puede ser negativo.');
      return;
    }

    setResultado({
      descuento: descuento.toFixed(2),
      sueldoNeto: sueldoNeto.toFixed(2),
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Descuento</Text>

      <Text style={styles.label}>Ingrese el sueldo:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 1500"
        value={sueldoInput}
        onChangeText={setSueldoInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularDescuento}>
        <Text style={styles.textoBoton}>Calcular</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

      {resultado && (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoResultado}>El descuento es: ${resultado.descuento}</Text>
          <Text style={styles.textoResultado}>El sueldo neto es: ${resultado.sueldoNeto}</Text>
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
    backgroundColor: '#28a745',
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
  },
  textoResultado: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    marginBottom: 5,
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