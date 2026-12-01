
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

export default function Ejercicio19() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);

  const calcular = () => {
    if (numero.trim() === '') {
      Alert.alert('Atención', 'Ingrese un número');
      return;
    }

    const valor = Number(numero.replace(',', '.'));

    if (!Number.isFinite(valor)) {
      Alert.alert('Error', 'Ingrese un número válido');
      return;
    }

    const pf = Math.trunc(valor);

    if (valor === pf) {
      setResultado('no tiene parte fraccionaria');
    } else {
      setResultado('tiene parte fraccionaria');
    }
  };

  const limpiar = () => {
    setNumero('');
    setResultado(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.ejercicio}>EJERCICIO 19</Text>

      <Text style={styles.titulo}>
        Parte fraccionaria
      </Text>

      <Text style={styles.descripcion}>
        Introduce un número para determinar si tiene
        o no una parte fraccionaria.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ingrese un número</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 15.75"
          keyboardType="decimal-pad"
          value={numero}
          onChangeText={setNumero}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={calcular}
        >
          <Text style={styles.textoBoton}>VERIFICAR NÚMERO</Text>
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
          <Text style={styles.subtitulo}>Resultado</Text>

          <Text style={styles.numeroResultado}>
            {numero}
          </Text>

          <View style={styles.separador} />

          <Text style={styles.mensaje}>
            El número {resultado}.
          </Text>

          <Text style={styles.explicacion}>
            {resultado === 'no tiene parte fraccionaria'
              ? 'Es un número entero.'
              : 'Es un número decimal.'}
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
    padding: 22,
    justifyContent: 'center',
  },
  ejercicio: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  titulo: {
    color: '#172554',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  descripcion: {
    color: '#64748B',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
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
    padding: 15,
    borderRadius: 10,
    fontSize: 17,
    marginBottom: 18,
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
    padding: 22,
    borderRadius: 18,
    marginTop: 22,
    alignItems: 'center',
    elevation: 3,
  },
  subtitulo: {
    fontSize: 19,
    color: '#172554',
    fontWeight: 'bold',
  },
  numeroResultado: {
    fontSize: 32,
    color: '#2563EB',
    fontWeight: 'bold',
    marginVertical: 15,
  },
  separador: {
    height: 1,
    backgroundColor: '#E2E8F0',
    width: '100%',
    marginVertical: 12,
  },
  mensaje: {
    fontSize: 17,
    color: '#172554',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  explicacion: {
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },
});
