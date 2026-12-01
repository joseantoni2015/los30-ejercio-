
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio20() {
  const [coefA, setCoefA] = useState('');
  const [coefB, setCoefB] = useState('');
  const [coefC, setCoefC] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    const a = Number(coefA);
    const b = Number(coefB);
    const c = Number(coefC);

    if (
      coefA.trim() === '' ||
      coefB.trim() === '' ||
      coefC.trim() === ''
    ) {
      Alert.alert('Atención', 'Ingrese los tres coeficientes.');
      return;
    }

    if (![a, b, c].every(Number.isFinite)) {
      Alert.alert('Error', 'Ingrese valores numéricos válidos.');
      return;
    }

    if (a === 0) {
      setResultado(
        "Esta no es una ecuación cuadrática. El coeficiente 'a' debe ser diferente de 0."
      );
      return;
    }

    const disc = Math.pow(b, 2) - 4 * a * c;

    if (disc > 0) {
      const x1 = (-b + Math.sqrt(disc)) / (2 * a);
      const x2 = (-b - Math.sqrt(disc)) / (2 * a);

      setResultado(
        `Discriminante positivo: ${disc.toFixed(2)}\n\n` +
        `Se obtienen dos soluciones reales:\n\n` +
        `X1 = ${x1.toFixed(2)}\n` +
        `X2 = ${x2.toFixed(2)}`
      );
    } else if (disc === 0) {
      const x = -b / (2 * a);

      setResultado(
        `Discriminante igual a cero: ${disc}\n\n` +
        `Se obtiene una solución real doble:\n\n` +
        `X = ${x.toFixed(2)}`
      );
    } else {
      const parteReal = -b / (2 * a);
      const parteImaginaria =
        Math.sqrt(Math.abs(disc)) / (2 * a);

      setResultado(
        `Discriminante negativo: ${disc.toFixed(2)}\n\n` +
        `Se obtienen dos soluciones imaginarias:\n\n` +
        `X1 = ${parteReal.toFixed(3)} + ${Math.abs(parteImaginaria).toFixed(4)}i\n` +
        `X2 = ${parteReal.toFixed(3)} - ${Math.abs(parteImaginaria).toFixed(4)}i`
      );
    }
  };

  const limpiar = () => {
    setCoefA('');
    setCoefB('');
    setCoefC('');
    setResultado('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Ecuación cuadrática</Text>

      <Text style={styles.subtitle}>
        Calculadora de soluciones reales e imaginarias
      </Text>

      <View style={styles.formula}>
        <Text style={styles.formulaText}>
          ax² + bx + c = 0
        </Text>
      </View>

      <Text style={styles.label}>Coeficiente A</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese el valor de A"
        keyboardType="numeric"
        value={coefA}
        onChangeText={setCoefA}
      />

      <Text style={styles.label}>Coeficiente B</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese el valor de B"
        keyboardType="numeric"
        value={coefB}
        onChangeText={setCoefB}
      />

      <Text style={styles.label}>Coeficiente C</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese el valor de C"
        keyboardType="numeric"
        value={coefC}
        onChangeText={setCoefC}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={calcular}
      >
        <Text style={styles.buttonText}>
          Calcular soluciones
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.clearButton}
        onPress={limpiar}
      >
        <Text style={styles.buttonText}>
          Limpiar
        </Text>
      </TouchableOpacity>

      {resultado !== '' && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>
            Resultado
          </Text>
          <Text style={styles.resultText}>
            {resultado}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 22,
    backgroundColor: '#F4F6FA',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
    marginTop: 25,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginVertical: 12,
  },
  formula: {
    backgroundColor: '#E2EAF7',
    padding: 20,
    borderRadius: 12,
    marginVertical: 18,
    alignItems: 'center',
  },
  formulaText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#173B70',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 7,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DCE7',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 17,
  },
  button: {
    backgroundColor: '#173B70',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  clearButton: {
    backgroundColor: '#687386',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  result: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
    borderLeftWidth: 5,
    borderLeftColor: '#173B70',
  },
  resultTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#173B70',
    marginBottom: 12,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 27,
  },
});
