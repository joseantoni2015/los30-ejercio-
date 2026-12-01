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
  // Estados para los tres lados del triángulo
  const [ladoA, setLadoA] = useState('');
  const [ladoB, setLadoB] = useState('');
  const [ladoC, setLadoC] = useState('');
  
  // Estado para guardar el resultado del área
  const [areaTriangulo, setAreaTriangulo] = useState<string | null>(null);

  const calcularArea = () => {
    // 1. Convertir los textos a números decimales (double.Parse)
    const a = parseFloat(ladoA);
    const b = parseFloat(ladoB);
    const c = parseFloat(ladoC);

    // 2. Validar que los valores sean números positivos
    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      Alert.alert("Error", "Por favor ingresa valores numéricos mayores a 0 para los 3 lados.");
      return;
    }

    // 3. Validar la desigualdad triangular (que los lados puedan formar un triángulo real)
    if (a + b <= c || a + c <= b || b + c <= a) {
      Alert.alert(
        "Triángulo inválido", 
        "La suma de dos lados siempre debe ser mayor al tercer lado."
      );
      setAreaTriangulo(null);
      return;
    }

    // 4. Calcular el semiperímetro (sm)
    const sm = (a + b + c) / 2;

    // 5. Fórmula de Herón: Math.sqrt(...) equivale a Math.Pow(..., 0.5)
    const areaCalculada = Math.sqrt(sm * (sm - a) * (sm - b) * (sm - c));

    // Redondear a 2 decimales (Math.Round(..., 2))
    setAreaTriangulo(areaCalculada.toFixed(2));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Área de un Triángulo</Text>
      <Text style={styles.subtituloTexto}>Fórmula de Herón</Text>

      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="Ingrese lado A"
          keyboardType="numeric"
          value={ladoA}
          onChangeText={setLadoA}
        />
        <TextInput
          style={styles.input}
          placeholder="Ingrese lado B"
          keyboardType="numeric"
          value={ladoB}
          onChangeText={setLadoB}
        />
        <TextInput
          style={styles.input}
          placeholder="Ingrese lado C"
          keyboardType="numeric"
          value={ladoC}
          onChangeText={setLadoC}
        />

        <TouchableOpacity style={styles.boton} onPress={calcularArea}>
          <Text style={styles.textoBoton}>Calcular Área</Text>
        </TouchableOpacity>
      </View>

      {/* Mostrar resultado en pantalla si ya fue calculado */}
      {areaTriangulo !== null && (
        <View style={styles.cajaResultados}>
          <Text style={styles.textoResultado}>
            El área del triángulo es: <Text style={styles.valorDestacado}>{areaTriangulo}</Text>
          </Text>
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
    color: '#333',
  },
  subtituloTexto: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 25,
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
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cajaResultados: {
    marginTop: 25,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  textoResultado: {
    fontSize: 18,
    color: '#333',
  },
  valorDestacado: {
    fontWeight: 'bold',
    color: '#0066cc',
    fontSize: 20,
  },
});