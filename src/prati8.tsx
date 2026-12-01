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
  const [horasInput, setHorasInput] = useState('');
  const [tarifaInput, setTarifaInput] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState('');

  const calcularSalario = () => {
    const horasTrabajadas = parseFloat(horasInput);
    const tarifa = parseFloat(tarifaInput);

    // Limpiar estados previos
    setError('');
    setResultado(null);

    // Validar que sean números válidos
    if (isNaN(horasTrabajadas) || isNaN(tarifa)) {
      setError('Por favor, ingrese valores numéricos válidos en ambos campos.');
      return;
    }

    if (horasTrabajadas < 0 || tarifa < 0) {
      setError('Las horas y la tarifa no pueden ser negativas.');
      return;
    }

    const salario = horasTrabajadas * tarifa;
    setResultado(salario.toFixed(2));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Salario Básico</Text>

      <Text style={styles.label}>Ingrese horas trabajadas:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 40"
        value={horasInput}
        onChangeText={setHorasInput}
      />

      <Text style={styles.label}>Ingrese tarifa por hora:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 15"
        value={tarifaInput}
        onChangeText={setTarifaInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularSalario}>
        <Text style={styles.textoBoton}>Calcular Salario</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

      {resultado !== null && (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoResultado}>El salario del trabajador es: ${resultado}</Text>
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
    backgroundColor: '#007bff',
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