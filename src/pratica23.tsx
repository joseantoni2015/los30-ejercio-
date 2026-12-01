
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

export default function Ejercicio25() {
  const [catetoA, setCatetoA] = useState('');
  const [catetoB, setCatetoB] = useState('');
  const [hipotenusa, setHipotenusa] = useState<number | null>(null);

  const calcular = () => {
    if (catetoA.trim() === '' || catetoB.trim() === '') {
      Alert.alert('Error', 'Ingrese ambos catetos');
      return;
    }

    const a = Number(catetoA);
    const b = Number(catetoB);

    if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
      Alert.alert('Error', 'Ingrese números positivos válidos');
      return;
    }

    const resultado = Math.round(
      Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2)) * 100
    ) / 100;

    setHipotenusa(resultado);
  };

  const limpiar = () => {
    setCatetoA('');
    setCatetoB('');
    setHipotenusa(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicio 25</Text>

      <Text style={styles.subtitulo}>
        Cálculo de la hipotenusa
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ingrese el primer cateto:</Text>

        <TextInput
          style={styles.input}
          value={catetoA}
          onChangeText={setCatetoA}
          keyboardType="decimal-pad"
          placeholder="Primer cateto"
        />

        <Text style={styles.label}>Ingrese el segundo cateto:</Text>

        <TextInput
          style={styles.input}
          value={catetoB}
          onChangeText={setCatetoB}
          keyboardType="decimal-pad"
          placeholder="Segundo cateto"
        />

        <TouchableOpacity style={styles.boton} onPress={calcular}>
          <Text style={styles.botonTexto}>Calcular hipotenusa</Text>
        </TouchableOpacity>
      </View>

      {hipotenusa !== null && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>
            Resultado
          </Text>

          <Text style={styles.resultadoTexto}>
            La hipotenusa es:
          </Text>

          <Text style={styles.valor}>
            {hipotenusa}
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.limpiar} onPress={limpiar}>
        <Text style={styles.botonTexto}>Limpiar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F3F6FA',
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitulo: {
    fontSize: 17,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    fontSize: 17,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    marginTop: 25,
    alignItems: 'center',
    elevation: 3,
  },
  resultadoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#173B70',
  },
  resultadoTexto: {
    fontSize: 16,
    marginTop: 12,
  },
  valor: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#16834A',
    marginTop: 8,
  },
  limpiar: {
    backgroundColor: '#D9534F',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
});
