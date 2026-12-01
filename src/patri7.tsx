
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

export default function Ejercicio06() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [serie, setSerie] = useState<number[]>([]);

  const calcular = () => {
    if (numero.trim() === '') {
      Alert.alert('Atención', 'Ingrese el número N');
      return;
    }

    const n = Number(numero);

    if (!Number.isInteger(n) || !Number.isFinite(n)) {
      Alert.alert('Error', 'Ingrese un número entero válido');
      return;
    }

    if (n < 0) {
      Alert.alert('Error', 'El número no puede ser negativo');
      return;
    }

    if (n > 1000) {
      Alert.alert('Atención', 'Ingrese un número menor o igual a 1000');
      return;
    }

    let suma = 0;
    const numeros: number[] = [];

    for (let x = 1; x <= n; x = x + 1) {
      suma = suma + x;
      numeros.push(x);
    }

    setSerie(numeros);
    setResultado(suma);
  };

  const limpiar = () => {
    setNumero('');
    setResultado(null);
    setSerie([]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.numeroEjercicio}>EJERCICIO 06</Text>

      <Text style={styles.titulo}>
        Suma de números naturales
      </Text>

      <Text style={styles.descripcion}>
        Ingresa un número N para calcular la suma
        de los primeros números naturales.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ingrese el número N:</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 5"
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
        />

        <TouchableOpacity style={styles.boton} onPress={calcular}>
          <Text style={styles.textoBoton}>CALCULAR SUMA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonLimpiar} onPress={limpiar}>
          <Text style={styles.textoLimpiar}>LIMPIAR</Text>
        </TouchableOpacity>
      </View>

      {resultado !== null && (
        <View style={styles.resultado}>
          <Text style={styles.subtitulo}>Serie generada</Text>

          <View style={styles.serie}>
            {serie.map((item) => (
              <View key={item} style={styles.numeroItem}>
                <Text style={styles.textoNumero}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.separador} />

          <Text style={styles.subtitulo}>Resultado de la suma</Text>

          <Text style={styles.suma}>{resultado}</Text>

          <Text style={styles.operacion}>
            {serie.join(' + ')} = {resultado}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F6FB',
    padding: 24,
    justifyContent: 'center',
  },
  numeroEjercicio: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
    marginBottom: 12,
  },
  descripcion: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    elevation: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    padding: 15,
    fontSize: 17,
    marginBottom: 20,
    color: '#0F172A',
  },
  boton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  botonLimpiar: {
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  textoLimpiar: {
    color: '#64748B',
    fontWeight: 'bold',
  },
  resultado: {
    backgroundColor: '#FFFFFF',
    marginTop: 22,
    padding: 22,
    borderRadius: 18,
    elevation: 3,
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 15,
  },
  serie: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  numeroItem: {
    backgroundColor: '#DBEAFE',
    padding: 12,
    borderRadius: 8,
    minWidth: 40,
    alignItems: 'center',
  },
  textoNumero: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  separador: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 20,
  },
  suma: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
    marginVertical: 10,
  },
  operacion: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});
