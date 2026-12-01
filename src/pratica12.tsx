import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  const [numeroInput, setNumeroInput] = useState('');
  const [contadorX, setContadorX] = useState(1);
  const [pares, setPares] = useState(0);
  const [impares, setImpares] = useState(0);
  const [positivos, setPositivos] = useState(0);
  const [negativos, setNegativos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [error, setError] = useState('');

  const procesarNumero = () => {
    const numero = parseInt(numeroInput);

    // Limpiar error previo
    setError('');

    // Validar que sea un número entero válido
    if (isNaN(numero)) {
      setError('Por favor, ingrese un número entero válido.');
      return;
    }

    let p = pares;
    let i = impares;
    let pos = positivos;
    let neg = negativos;

    // Lógica del ejercicio original
    if (numero % 2 === 0) {
      p = p + 1;
      setPares(p);
    } else {
      i = i + 1;
      setImpares(i);
    }

    if (numero > 0) {
      pos = pos + 1;
      setPositivos(pos);
    } else {
      // Nota: Siguiendo tu lógica original, cualquier número <= 0 cuenta como negativo
      neg = neg + 1;
      setNegativos(neg);
    }

    // Limpiar el input para el siguiente número
    setNumeroInput('');

    // Controlar el ciclo hasta 50
    if (contadorX < 50) {
      setContadorX(contadorX + 1);
    } else {
      setFinalizado(true);
    }
  };

  const reiniciarPrograma = () => {
    setContadorX(1);
    setPares(0);
    setImpares(0);
    setPositivos(0);
    setNegativos(0);
    setFinalizado(false);
    setNumeroInput('');
    setError('');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.titulo}>Contador de 50 Números</Text>

        {!finalizado ? (
          <>
            <Text style={styles.subtitulo}>Ingrese el {contadorX}º número:</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder={`Número ${contadorX} de 50`}
              value={numeroInput}
              onChangeText={setNumeroInput}
            />

            <TouchableOpacity style={styles.boton} onPress={procesarNumero}>
              <Text style={styles.textoBoton}>Ingresar Número</Text>
            </TouchableOpacity>

            <Text style={styles.progreso}>Progreso: {contadorX} / 50</Text>
          </>
        ) : (
          <View style={styles.cajaResultado}>
            <Text style={styles.tituloResultado}>Resultados Finales:</Text>
            <Text style={styles.textoResultado}>• Pares: {pares}</Text>
            <Text style={styles.textoResultado}>• Impares: {impares}</Text>
            <Text style={styles.textoResultado}>• Positivos: {positivos}</Text>
            <Text style={styles.textoResultado}>• Negativos: {negativos}</Text>

            <TouchableOpacity style={[styles.boton, { backgroundColor: '#6c757d', marginTop: 20 }]} onPress={reiniciarPrograma}>
              <Text style={styles.textoBoton}>Reiniciar</Text>
            </TouchableOpacity>
          </View>
        )}

        {error !== '' && (
          <View style={styles.cajaError}>
            <Text style={styles.textoError}>{error}</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  subtitulo: {
    fontSize: 18,
    marginBottom: 10,
    color: '#444',
    fontWeight: '600',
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
    backgroundColor: '#20c997',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  progreso: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  cajaResultado: {
    marginTop: 10,
    padding: 20,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
  },
  tituloResultado: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  textoResultado: {
    fontSize: 16,
    color: '#222',
    marginBottom: 8,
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