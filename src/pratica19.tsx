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
  // Estados para los números ingresados
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  
  // Contador de procesos (inicia en 0, termina al llegar a 10)
  const [contador, setContador] = useState(0);
  
  // Estado para guardar los resultados del proceso actual
  const [resultados, setResultados] = useState<{
    proceso: number;
    suma: number;
    resta: number;
    multiplicacion: number;
    division: number | string;
  } | null>(null);

  const calcularOperaciones = () => {
    // 1. Validar que ya no se hayan completado los 10 procesos
    if (contador >= 10) {
      Alert.alert("Aviso", "Ya se completaron los 10 procesos.");
      return;
    }

    // 2. Convertir los textos a números decimales (equivale a double.Parse)
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    // Validar que ambos campos tengan números válidos
    if (isNaN(n1) || isNaN(n2)) {
      Alert.alert("Error", "Por favor ingresa dos números válidos.");
      return;
    }

    // 3. Incrementar el contador (c = c + 1)
    const nuevoContador = contador + 1;
    setContador(nuevoContador);

    // 4. Realizar los cálculos (equivale a Math.Round(..., 2))
    const suma = n1 + n2;
    const resta = n1 - n2;
    const multiplicacion = n1 * n2;
    const division = n2 !== 0 ? (n1 / n2).toFixed(2) : "No se puede dividir entre 0";

    // Guardar resultados para mostrarlos en pantalla
    setResultados({
      proceso: nuevoContador,
      suma,
      resta,
      multiplicacion,
      division
    });

    // Limpiar los inputs para el siguiente proceso
    setNum1('');
    setNum2('');
  };

  // Función opcional para reiniciar todo al llegar a 10
  const reiniciar = () => {
    setContador(0);
    setResultados(null);
    setNum1('');
    setNum2('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Calculadora (10 Procesos)</Text>
      
      {/* Indicador del contador */}
      <Text style={styles.contadorTexto}>
        {contador < 10 
          ? `PROCESO Nº ${contador + 1} de 10` 
          : "¡FINAL DEL PROCESO! (10/10 completados)"}
      </Text>

      {/* Si el contador es menor a 10, mostramos el formulario */}
      {contador < 10 ? (
        <View style={styles.formulario}>
          <TextInput
            style={styles.input}
            placeholder="Ingrese primer número"
            keyboardType="numeric"
            value={num1}
            onChangeText={setNum1}
          />
          <TextInput
            style={styles.input}
            placeholder="Ingrese segundo número"
            keyboardType="numeric"
            value={num2}
            onChangeText={setNum2}
          />
          <TouchableOpacity style={styles.boton} onPress={calcularOperaciones}>
            <Text style={styles.textoBoton}>Calcular Proceso {contador + 1}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.botonReiniciar} onPress={reiniciar}>
          <Text style={styles.textoBoton}>Reiniciar los 10 procesos</Text>
        </TouchableOpacity>
      )}

      {/* Mostrar resultados en pantalla */}
      {resultados && (
        <View style={styles.cajaResultados}>
          <Text style={styles.subtitulo}>Resultados del Proceso Nº {resultados.proceso}:</Text>
          <Text style={styles.textoResultado}>La suma es: {resultados.suma}</Text>
          <Text style={styles.textoResultado}>La resta es: {resultados.resta}</Text>
          <Text style={styles.textoResultado}>La multiplicación es: {resultados.multiplicacion}</Text>
          <Text style={styles.textoResultado}>La división es: {resultados.division}</Text>
        </View>
      )}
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
    marginBottom: 10,
    color: '#333',
  },
  contadorTexto: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#0066cc',
    marginBottom: 20,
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
    marginTop: 5,
  },
  botonReiniciar: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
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
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  textoResultado: {
    fontSize: 16,
    marginBottom: 4,
    color: '#555',
  },
});