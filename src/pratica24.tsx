import { useState } from 'react';
import { Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [radio, setRadio] = useState('');
  const [resultados, setResultados] = useState<{
    longitud: string;
    area: string;
    volumen: string;
  } | null>(null);

  const calcular = () => {
    // Reemplaza comas por puntos por si el teclado del teléfono usa coma decimal
    const r = parseFloat(radio.replace(',', '.'));

    if (isNaN(r) || r <= 0) {
      alert('Por favor, ingrese un radio válido mayor a 0.');
      return;
    }

    const pi = 3.14; // O puedes usar Math.PI para mayor exactitud

    // Cálculos (en JavaScript 4 / 3 ya da decimales correctamente: 1.333...)
    const longitud = (2 * pi * r).toFixed(2);
    const area = (pi * Math.pow(r, 2)).toFixed(2);
    const volumen = ((4 / 3) * pi * Math.pow(r, 3)).toFixed(2);

    setResultados({ longitud, area, volumen });
    Keyboard.dismiss(); // Oculta el teclado al calcular
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cálculo Geométrico</Text>

      <Text style={styles.label}>Ingrese el radio:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. 5.5"
        keyboardType="numeric"
        value={radio}
        onChangeText={setRadio}
      />

      <TouchableOpacity style={styles.boton} onPress={calcular}>
        <Text style={styles.textoBoton}>Calcular</Text>
      </TouchableOpacity>

      {resultados && (
        <View style={styles.cajaResultados}>
          <Text style={styles.resultadoTexto}>
            Longitud de la circunferencia: <Text style={styles.valor}>{resultados.longitud}</Text>
          </Text>
          <Text style={styles.resultadoTexto}>
            Área del círculo: <Text style={styles.valor}>{resultados.area}</Text>
          </Text>
          <Text style={styles.resultadoTexto}>
            Volumen de la esfera: <Text style={styles.valor}>{resultados.volumen}</Text>
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f9',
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
    marginBottom: 8,
    color: '#555',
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
    backgroundColor: '#007AFF',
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
    marginTop: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  resultadoTexto: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
  },
  valor: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
});