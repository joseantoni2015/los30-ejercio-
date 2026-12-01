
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

export default function Ejercicio05() {
  const [tiempo, setTiempo] = useState('');
  const [resultado, setResultado] = useState<{
    dias: number;
    horas: number;
    minutos: number;
  } | null>(null);

  const calcular = () => {
    if (tiempo.trim() === '') {
      Alert.alert('Atención', 'Ingrese un tiempo en minutos');
      return;
    }

    const total = Number(tiempo);

    if (!Number.isInteger(total) || !Number.isFinite(total)) {
      Alert.alert('Error', 'Ingrese un número entero válido');
      return;
    }

    if (total < 0) {
      Alert.alert('Error', 'El tiempo no puede ser negativo');
      return;
    }

    const dias = Math.floor(total / 1440);
    const x = total % 1440;
    const horas = Math.floor(x / 60);
    const minutos = x % 60;

    setResultado({ dias, horas, minutos });
  };

  const limpiar = () => {
    setTiempo('');
    setResultado(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.numero}>EJERCICIO 05</Text>

      <Text style={styles.titulo}>
        Conversión de tiempo
      </Text>

      <Text style={styles.descripcion}>
        Introduce un tiempo en minutos para calcular
        su equivalente en días, horas y minutos.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Tiempo en minutos</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 1500"
          keyboardType="numeric"
          value={tiempo}
          onChangeText={setTiempo}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={calcular}
        >
          <Text style={styles.textoBoton}>CALCULAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonLimpiar}
          onPress={limpiar}
        >
          <Text style={styles.textoLimpiar}>LIMPIAR</Text>
        </TouchableOpacity>
      </View>

      {resultado !== null && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>
            Resultado
          </Text>

          <View style={styles.fila}>
            <Text style={styles.valor}>{resultado.dias}</Text>
            <Text style={styles.unidad}>Días</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.valor}>{resultado.horas}</Text>
            <Text style={styles.unidad}>Horas</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.valor}>{resultado.minutos}</Text>
            <Text style={styles.unidad}>Minutos</Text>
          </View>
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
  numero: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
    marginBottom: 12,
  },
  descripcion: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 28,
    lineHeight: 23,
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
  resultadoTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 15,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  valor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  unidad: {
    fontSize: 17,
    color: '#475569',
  },
});
