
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

export default function Ejercicio09() {
  const [nota, setNota] = useState('');
  const [notas, setNotas] = useState<number[]>([]);

  const agregarNota = () => {
    if (nota.trim() === '') {
      Alert.alert('Atención', 'Introduce una nota');
      return;
    }

    const valor = Number(nota);

    if (!Number.isFinite(valor) || valor < 0 || valor > 20) {
      Alert.alert('Error', 'La nota debe estar entre 0 y 20');
      return;
    }

    setNotas([...notas, valor]);
    setNota('');
  };

  const calcular = () => {
    if (notas.length === 0) {
      Alert.alert('Atención', 'Debes ingresar al menos una nota');
      return;
    }
  };

  const aprobadas = notas.filter(n => n > 10.5);
  const desaprobadas = notas.filter(n => n >= 0 && n <= 10.5);

  const promedio = (lista: number[]) => {
    if (lista.length === 0) return 'No aplica';

    const suma = lista.reduce((total, n) => total + n, 0);

    return (suma / lista.length).toFixed(1);
  };

  const promedioFinal = promedio(notas);
  const promedioAprobadas = promedio(aprobadas);
  const promedioDesaprobadas = promedio(desaprobadas);

  const limpiar = () => {
    setNotas([]);
    setNota('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.ejercicio}>EJERCICIO 09</Text>

      <Text style={styles.titulo}>
        Registro de notas
      </Text>

      <Text style={styles.descripcion}>
        Introduce las notas del estudiante para calcular
        aprobados, desaprobados y promedios.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Introduce la nota (0 - 20)</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 15"
          keyboardType="decimal-pad"
          value={nota}
          onChangeText={setNota}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={agregarNota}
        >
          <Text style={styles.textoBoton}>AGREGAR NOTA</Text>
        </TouchableOpacity>

        <Text style={styles.contador}>
          Notas ingresadas: {notas.length}
        </Text>

        {notas.length > 0 && (
          <View style={styles.lista}>
            {notas.map((item, index) => (
              <View key={index} style={styles.notaItem}>
                <Text style={styles.notaTexto}>
                  Nota {index + 1}
                </Text>
                <Text style={styles.notaValor}>{item}</Text>
                <Text style={item > 10.5 ? styles.aprobado : styles.desaprobado}>
                  {item > 10.5 ? 'Aprobado' : 'Desaprobado'}
                </Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.botonCalcular}
          onPress={calcular}
        >
          <Text style={styles.textoBoton}>CALCULAR RESULTADOS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonLimpiar}
          onPress={limpiar}
        >
          <Text style={styles.textoLimpiar}>LIMPIAR TODO</Text>
        </TouchableOpacity>
      </View>

      {notas.length > 0 && (
        <View style={styles.resultado}>
          <Text style={styles.subtitulo}>Resultados del estudiante</Text>

          <View style={styles.fila}>
            <Text style={styles.textoResultado}>Notas desaprobadas</Text>
            <Text style={styles.valor}>{desaprobadas.length}</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.textoResultado}>Notas aprobadas</Text>
            <Text style={styles.valor}>{aprobadas.length}</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.textoResultado}>Promedio general</Text>
            <Text style={styles.valor}>{promedioFinal}</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.textoResultado}>Promedio aprobadas</Text>
            <Text style={styles.valor}>{promedioAprobadas}</Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.textoResultado}>Promedio desaprobadas</Text>
            <Text style={styles.valor}>{promedioDesaprobadas}</Text>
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
    padding: 22,
  },
  ejercicio: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
  },
  descripcion: {
    color: '#64748B',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 18,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    elevation: 4,
  },
  label: {
    color: '#334155',
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    padding: 15,
    fontSize: 17,
    marginBottom: 15,
    color: '#0F172A',
  },
  boton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  contador: {
    color: '#64748B',
    marginVertical: 15,
    fontWeight: '600',
  },
  lista: {
    gap: 10,
  },
  notaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 9,
  },
  notaTexto: {
    color: '#334155',
  },
  notaValor: {
    fontWeight: 'bold',
    color: '#172554',
  },
  aprobado: {
    color: '#16A34A',
    fontSize: 12,
    fontWeight: 'bold',
  },
  desaprobado: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: 'bold',
  },
  botonCalcular: {
    backgroundColor: '#172554',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  botonLimpiar: {
    padding: 14,
    alignItems: 'center',
  },
  textoLimpiar: {
    color: '#64748B',
    fontWeight: 'bold',
  },
  resultado: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginTop: 22,
    marginBottom: 25,
    elevation: 3,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 15,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  textoResultado: {
    color: '#475569',
    fontSize: 13,
    flex: 1,
  },
  valor: {
    color: '#2563EB',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
