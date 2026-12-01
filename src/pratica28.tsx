
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio30() {
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [promedio, setPromedio] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState('');

  const calcularPromedio = () => {
    const n1 = Number(nota1);
    const n2 = Number(nota2);

    if (
      nota1.trim() === '' ||
      nota2.trim() === '' ||
      !Number.isFinite(n1) ||
      !Number.isFinite(n2)
    ) {
      setMensaje('Ingrese ambas notas correctamente.');
      setPromedio(null);
      setEstado('');
      return;
    }

    if (n1 < 0 || n1 > 20 || n2 < 0 || n2 > 20) {
      setMensaje(
        'ERROR: Las notas ingresadas no se encuentran en la escala vigesimal (0-20).'
      );
      setPromedio(null);
      setEstado('');
      return;
    }

    const resultado = (n1 + n2) / 2;

    setPromedio(resultado);
    setMensaje('');

    if (resultado >= 10.5) {
      setEstado('APROBADO');
    } else {
      setEstado('DESAPROBADO');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicio 30</Text>

      <Text style={styles.subtitulo}>
        Promedio de dos notas
      </Text>

      <Text style={styles.descripcion}>
        Ingresa las dos calificaciones para conocer tu promedio.
      </Text>

      <Text style={styles.label}>Primera nota</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese primera nota"
        keyboardType="decimal-pad"
        value={nota1}
        onChangeText={setNota1}
      />

      <Text style={styles.label}>Segunda nota</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese segunda nota"
        keyboardType="decimal-pad"
        value={nota2}
        onChangeText={setNota2}
      />

      <Text style={styles.escala}>
        Escala de calificación: 0 - 20
      </Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={calcularPromedio}
      >
        <Text style={styles.textoBoton}>
          Calcular promedio
        </Text>
      </TouchableOpacity>

      {mensaje !== '' && (
        <Text style={styles.error}>{mensaje}</Text>
      )}

      {promedio !== null && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>
            Tu promedio es:
          </Text>

          <Text style={styles.numero}>
            {promedio.toFixed(2)}
          </Text>

          <Text
            style={[
              styles.estado,
              {
                color:
                  estado === 'APROBADO' ? '#16803C' : '#D32F2F',
              },
            ]}
          >
            {estado}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F4F6FA',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },
  descripcion: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
  },
  escala: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  resultado: {
    backgroundColor: '#FFF',
    padding: 25,
    borderRadius: 12,
    marginTop: 25,
    alignItems: 'center',
  },
  resultadoTitulo: {
    fontSize: 17,
    color: '#333',
  },
  numero: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#173B70',
    marginVertical: 10,
  },
  estado: {
    fontSize: 23,
    fontWeight: 'bold',
  },
  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15,
  },
});
