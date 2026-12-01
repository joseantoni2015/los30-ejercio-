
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

export default function Ejercicio11() {
  const [precio, setPrecio] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [factura, setFactura] = useState<{
    precioventa: number;
    iva: number;
    preciobruto: number;
    descuento: number;
    totalpagar: number;
  } | null>(null);

  const calcularFactura = () => {
    if (precio.trim() === '' || cantidad.trim() === '') {
      Alert.alert('Atención', 'Complete todos los campos');
      return;
    }

    const p = Number(precio);
    const n = Number(cantidad);

    if (!Number.isFinite(p) || !Number.isFinite(n) ||
        p <= 0 || n <= 0) {
      Alert.alert(
        'Error',
        'El precio y la cantidad deben ser mayores que cero'
      );
      return;
    }

    if (!Number.isInteger(n)) {
      Alert.alert('Error', 'La cantidad debe ser un número entero');
      return;
    }

    const precioventa = p * n;
    const iva = Math.round(precioventa * 0.15 * 100) / 100;
    const preciobruto = precioventa + iva;

    let descuento = 0;

    if (preciobruto >= 50) {
      descuento = Math.round(preciobruto * 0.05 * 100) / 100;
    }

    const totalpagar = preciobruto - descuento;

    setFactura({
      precioventa,
      iva,
      preciobruto,
      descuento,
      totalpagar,
    });
  };

  const limpiar = () => {
    setPrecio('');
    setCantidad('');
    setFactura(null);
  };

  const moneda = (valor: number) => valor.toFixed(2);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.ejercicio}>EJERCICIO 11</Text>

      <Text style={styles.titulo}>Sistema de facturación</Text>

      <Text style={styles.descripcion}>
        Calcula el importe de una compra incluyendo IVA
        del 15% y descuento del 5% cuando corresponda.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Precio del artículo</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 100"
          keyboardType="decimal-pad"
          value={precio}
          onChangeText={setPrecio}
        />

        <Text style={styles.label}>Número de artículos</Text>

        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 3"
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={calcularFactura}
        >
          <Text style={styles.textoBoton}>GENERAR FACTURA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonLimpiar}
          onPress={limpiar}
        >
          <Text style={styles.textoLimpiar}>LIMPIAR</Text>
        </TouchableOpacity>
      </View>

      {factura !== null && (
        <View style={styles.factura}>
          <Text style={styles.facturaTitulo}>
            DATOS DE LA FACTURA
          </Text>

          <View style={styles.separador} />

          <View style={styles.fila}>
            <Text style={styles.concepto}>Precio de venta</Text>
            <Text style={styles.valor}>
              {moneda(factura.precioventa)}
            </Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.concepto}>IVA (15%)</Text>
            <Text style={styles.valor}>
              {moneda(factura.iva)}
            </Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.concepto}>Precio bruto</Text>
            <Text style={styles.valor}>
              {moneda(factura.preciobruto)}
            </Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.concepto}>Descuento (5%)</Text>
            <Text style={styles.descuento}>
              - {moneda(factura.descuento)}
            </Text>
          </View>

          <View style={styles.separador} />

          <Text style={styles.totalLabel}>TOTAL A PAGAR</Text>

          <Text style={styles.total}>
            {moneda(factura.totalpagar)}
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
    marginBottom: 9,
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
  factura: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    marginTop: 22,
    marginBottom: 25,
    elevation: 3,
  },
  facturaTitulo: {
    color: '#172554',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  separador: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 18,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  concepto: {
    color: '#64748B',
    fontSize: 14,
  },
  valor: {
    color: '#172554',
    fontSize: 15,
    fontWeight: '600',
  },
  descuento: {
    color: '#16A34A',
    fontWeight: 'bold',
  },
  totalLabel: {
    color: '#64748B',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 5,
  },
  total: {
    color: '#2563EB',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
});
