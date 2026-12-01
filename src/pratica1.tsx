import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [horasTrabajadas, setHorasTrabajadas] = useState('');
  const [tarifa, setTarifa] = useState('');
  const [resultado, setResultado] = useState('');

  const calcularSalario = () => {
    const horas = parseFloat(horasTrabajadas);
    const pagoHora = parseFloat(tarifa);

    if (isNaN(horas) || isNaN(pagoHora)) {
      setResultado('Por favor, ingrese valores numéricos válidos.');
      return;
    }

    if (horas <= 40 && horas >= 0) {
      const salario = horas * pagoHora;
      setResultado(`El salario es: $${salario.toFixed(2)}`);
    } else if (horas > 40) {
      const horasExtra = horas - 40;
      const tarifaExtra = pagoHora + 0.5 * pagoHora;
      const salario = horasExtra * tarifaExtra + 40 * pagoHora;
      setResultado(`El salario es: $${salario.toFixed(2)}`);
    } else {
      setResultado('Las horas trabajadas no pueden ser negativas.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Salario</Text>

      <Text style={styles.label}>Ingrese horas trabajadas:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 45"
        value={horasTrabajadas}
        onChangeText={setHorasTrabajadas}
      />

      <Text style={styles.label}>Ingrese tarifa por hora:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 15"
        value={tarifa}
        onChangeText={setTarifa}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularSalario}>
        <Text style={styles.textoBoton}>Calcular Salario</Text>
      </TouchableOpacity>

      {resultado !== '' && (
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
});
