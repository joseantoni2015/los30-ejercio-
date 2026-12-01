
import { useState } from 'react';
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function Ejercicio27() {
  const [consumo, setConsumo] = useState('');
  const [contador, setContador] = useState(0);
  const [total, setTotal] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [resultados, setResultados] = useState<
    { numero: number; consumo: number; descuento: number; pago: number }[]
  >([]);

  const registrarConsumo = () => {
    const valor = parseFloat(consumo);

    if (consumo.trim() === '' || isNaN(valor) || valor < 0) {
      Alert.alert('Error', 'Ingrese un consumo válido.');
      return;
    }

    const descuento = valor > 130 ? valor * 0.15 : 0;
    const pago = valor - descuento;

    const nuevoTotal = total + pago;
    const nuevoContador = contador + 1;

    setTotal(nuevoTotal);
    setContador(nuevoContador);

    setResultados([
      ...resultados,
      {
        numero: nuevoContador,
        consumo: valor,
        descuento,
        pago
      }
    ]);

    setConsumo('');

    if (nuevoContador === 130) {
      setTerminado(true);
      Alert.alert(
        'Proceso terminado',
        `Total de los consumos: $${nuevoTotal.toFixed(2)}`
      );
    }
  };

  const reiniciar = () => {
    setConsumo('');
    setContador(0);
    setTotal(0);
    setResultados([]);
    setTerminado(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicio 27</Text>
      <Text style={styles.subtitulo}>Pagos de Restaurante</Text>

      <Text style={styles.progreso}>
        Consumo {contador} de 130
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese el consumo"
        keyboardType="decimal-pad"
        value={consumo}
        onChangeText={setConsumo}
        editable={!terminado}
      />

      <Button
        title="Registrar consumo"
        onPress={registrarConsumo}
        disabled={terminado}
      />

      <View style={styles.resultado}>
        <Text style={styles.texto}>
          Total acumulado: ${total.toFixed(2)}
        </Text>
        <Text style={styles.texto}>
          Consumos registrados: {contador}/130
        </Text>
      </View>

      {resultados.map((item) => (
        <View key={item.numero} style={styles.tarjeta}>
          <Text>Consumo #{item.numero}</Text>
          <Text>Consumo: ${item.consumo.toFixed(2)}</Text>
          <Text>Descuento: ${item.descuento.toFixed(2)}</Text>
          <Text>Pago: ${item.pago.toFixed(2)}</Text>
        </View>
      ))}

      {terminado && (
        <View style={styles.resultado}>
          <Text style={styles.titulo}>
            Proceso terminado
          </Text>
          <Text style={styles.texto}>
            Total de los 130 consumos:
          </Text>
          <Text style={styles.total}>
            ${total.toFixed(2)}
          </Text>
        </View>
      )}

      <Button title="Reiniciar ejercicio" onPress={reiniciar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6FA'
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20
  },
  subtitulo: {
    fontSize: 19,
    textAlign: 'center',
    marginBottom: 20
  },
  progreso: {
    fontSize: 17,
    marginBottom: 12,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 14,
    marginBottom: 15
  },
  resultado: {
    backgroundColor: '#DCEAFE',
    padding: 18,
    borderRadius: 10,
    marginVertical: 20
  },
  texto: {
    fontSize: 17,
    marginVertical: 5
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  },
  total: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#176B45'
  }
});
