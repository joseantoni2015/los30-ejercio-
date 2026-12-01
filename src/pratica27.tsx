import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  const CAJA_INICIAL = 3.71; // Caja inicial de la compañía
  const [caja] = useState(CAJA_INICIAL);
  const [egresoInput, setEgresoInput] = useState('');
  const [egresos, setEgresos] = useState<number[]>([]);
  const [finalizado, setFinalizado] = useState(false);

  const registrarEgreso = () => {
    if (finalizado) {
      Alert.alert("Aviso", "El proceso ya ha finalizado. Presione reiniciar para comenzar de nuevo.");
      return;
    }

    const valor = parseFloat(egresoInput);

    if (isNaN(valor)) {
      Alert.alert("Error", "Por favor ingresa un número válido.");
      return;
    }

    // Si el usuario ingresa -1, se termina el proceso (valor centinela)
    if (valor === -1) {
      setFinalizado(true);
      setEgresoInput('');
      return;
    }

    if (valor < 0) {
      Alert.alert("Error", "El egreso no puede ser negativo (use -1 para terminar).");
      return;
    }

    // Guardar el egreso en la lista de egresos
    setEgresos([...egresos, valor]);
    setEgresoInput('');
  };

  const reiniciar = () => {
    setEgresos([]);
    setFinalizado(false);
    setEgresoInput('');
  };

  // Calcular el total sumando todos los egresos registrados
  const totalEgresos = egresos.reduce((acc, curr) => acc + curr, 0);
  const restoCaja = caja - totalEgresos;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Control de Egresos</Text>
      <Text style={styles.subtitulo}>Compañía Barner - Caja Inicial: ${caja.toFixed(2)}</Text>
      
      {!finalizado ? (
        <View style={styles.formulario}>
          <Text style={styles.contadorTexto}>
            Egreso Nº {egresos.length + 1} (Ingrese -1 para terminar)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ingrese monto del egreso"
            keyboardType="numeric"
            value={egresoInput}
            onChangeText={setEgresoInput}
          />
          <TouchableOpacity style={styles.boton} onPress={registrarEgreso}>
            <Text style={styles.textoBoton}>Registrar Egreso</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.finalContainer}>
          <Text style={styles.textoFinal}>¡Proceso Finalizado!</Text>
          <TouchableOpacity style={styles.botonReiniciar} onPress={reiniciar}>
            <Text style={styles.textoBoton}>Reiniciar Caja</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Mostrar resultados actuales o finales */}
      <View style={styles.cajaResultados}>
        <Text style={styles.subtituloResultados}>Resumen:</Text>
        <Text style={styles.textoResultado}>Egresos registrados: {egresos.length}</Text>
        <Text style={styles.textoResultado}>El total de egresos es: ${totalEgresos.toFixed(2)}</Text>
        <Text style={styles.textoResultado}>Lo sobrante en caja es: ${restoCaja.toFixed(2)}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 25,
  },
  contadorTexto: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0066cc',
    marginBottom: 10,
    textAlign: 'center',
  },
  formulario: {
    gap: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  boton: {
    backgroundColor: '#0066cc',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonReiniciar: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  finalContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  textoFinal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d9534f',
    marginBottom: 10,
    textAlign: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cajaResultados: {
    marginTop: 25,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  subtituloResultados: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  textoResultado: {
    fontSize: 16,
    marginBottom: 6,
    color: '#555',
  },
});