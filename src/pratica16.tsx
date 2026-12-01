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
  const [caracterInput, setCaracterInput] = useState('');
  const [primeraVocal, setPrimeraVocal] = useState('');
  const [encontrada, setEncontrada] = useState(false);
  const [error, setError] = useState('');

  const procesarCaracter = () => {
    // Limpiar error previo
    setError('');

    // Validar que se haya ingresado al menos un carácter
    if (caracterInput.trim() === '') {
      setError('Por favor, ingrese un carácter.');
      return;
    }

    // Tomar solo el primer carácter ingresado (en minúscula para comparar fácilmente)
    const caracter = caracterInput.trim().toLowerCase().charAt(0);

    // Validar si es una vocal
    if (caracter === 'a' || caracter === 'e' || caracter === 'i' || caracter === 'o' || caracter === 'u') {
      setPrimeraVocal(caracter);
      setEncontrada(true);
    } else {
      // Si no es vocal, limpiamos el input para seguir intentando
      setCaracterInput('');
    }
  };

  const reiniciarPrograma = () => {
    setCaracterInput('');
    setPrimeraVocal('');
    setEncontrada(false);
    setError('');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.titulo}>Encontrar Primera Vocal</Text>

      {!encontrada ? (
        <>
          <Text style={styles.label}>Ingrese un carácter:</Text>
          <TextInput
            style={styles.input}
            maxLength={1}
            placeholder="Ej: b, x, a..."
            value={caracterInput}
            onChangeText={setCaracterInput}
          />

          <TouchableOpacity style={styles.boton} onPress={procesarCaracter}>
            <Text style={styles.textoBoton}>Enviar Carácter</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.cajaResultado}>
          <Text style={styles.textoResultado}>¡Vocal encontrada!</Text>
          <Text style={styles.textoVocal}>La primera vocal ingresada fue: {primeraVocal}</Text>

          <TouchableOpacity style={[styles.boton, { backgroundColor: '#6c757d', marginTop: 20 }]} onPress={reiniciarPrograma}>
            <Text style={styles.textoBoton}>Intentar de nuevo</Text>
          </TouchableOpacity>
        </View>
      )}

      {error !== '' && (
        <View style={styles.cajaError}>
          <Text style={styles.textoError}>{error}</Text>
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
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#17a2b8',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cajaResultado: {
    marginTop: 10,
    padding: 20,
    backgroundColor: '#d4edda',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c3e6cb',
  },
  textoResultado: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#155724',
    marginBottom: 10,
  },
  textoVocal: {
    fontSize: 16,
    color: '#155724',
    textAlign: 'center',
  },
  cajaError: {
    marginTop: 20,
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