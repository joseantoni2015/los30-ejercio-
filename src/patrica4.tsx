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
  const [tiempoInput, setTiempoInput] = useState('');
  const [resultado, setResultado] = useState('');
  const [error, setError] = useState('');

  const calcularSegundos = () => {
    const tiempoSegundos = parseInt(tiempoInput);

    // Limpiar estados previos
    setError('');
    setResultado('');

    // Validar que sea un número entero válido
    if (isNaN(tiempoSegundos)) {
      setError('Por favor, ingrese un valor numérico entero válido.');
      return;
    }

    if (tiempoSegundos < 60 && tiempoSegundos > 0) {
      const segundosRestantes = 60 - tiempoSegundos;
      setResultado(`Le falta ${segundosRestantes} segundos para convertirse en minuto.`);
    } else if (tiempoSegundos >= 60) {
      const minutos = Math.floor(tiempoSegundos / 60);
      const segundosRestantes = 60 - (tiempoSegundos % 60);
      // Nota: Si es exacto (múltiplo de 60), los segundos restantes para el *siguiente* minuto serían 60 o se puede adaptar, 
      // pero mantenemos exactamente la lógica matemática de tu código original:
      const residuo = tiempoSegundos % 60;
      const faltantesRestantes = residuo === 0 ? 0 : 60 - residuo;

      setResultado(`Equivale a ${minutos} minutos y le faltan ${faltantesRestantes} segundos para convertirse en el siguiente minuto.`);
    } else {
      setError('Error: La cantidad de segundos debe ser un número positivo mayor a 0.');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Calculadora de Segundos Restantes</Text>

      <Text style={styles.label}>Ingrese el tiempo en segundos:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ej: 45"
        value={tiempoInput}
        onChangeText={setTiempoInput}
      />

      <TouchableOpacity style={styles.boton} onPress={calcularSegundos}>
        <Text style={styles.textoBoton}>Calcular</Text>
      </TouchableOpacity>

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
        </View>
      )}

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
    backgroundColor: '#17a2b8',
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