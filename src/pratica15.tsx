
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio15() {
  const [resultado, setResultado] = useState<{
    suma: number;
    producto: string;
    numeros: number[];
  } | null>(null);

  const calcular = () => {
    let suma = 0;
    let producto = 1n;
    const numeros: number[] = [];

    for (let x = 20; x <= 400; x = x + 2) {
      suma = suma + x;
      producto = producto * BigInt(x);
      numeros.push(x);
    }

    setResultado({
      suma,
      producto: producto.toString(),
      numeros,
    });
  };

  const limpiar = () => {
    setResultado(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.ejercicio}>EJERCICIO 15</Text>

      <Text style={styles.titulo}>
        Números pares
      </Text>

      <Text style={styles.descripcion}>
        Calcula la suma y el producto de los números
        pares comprendidos entre 20 y 400.
      </Text>

      <View style={styles.card}>
        <Text style={styles.rango}>RANGO DE OPERACIÓN</Text>

        <View style={styles.rangoNumeros}>
          <Text style={styles.numeroGrande}>20</Text>
          <Text style={styles.separadorRango}>—</Text>
          <Text style={styles.numeroGrande}>400</Text>
        </View>

        <Text style={styles.info}>
          Se utilizarán todos los números pares del rango.
        </Text>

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
          <Text style={styles.subtitulo}>Resultados</Text>

          <View style={styles.fila}>
            <Text style={styles.label}>Cantidad de números pares</Text>
            <Text style={styles.valor}>
              {resultado.numeros.length}
            </Text>
          </View>

          <View style={styles.fila}>
            <Text style={styles.label}>Suma total</Text>
            <Text style={styles.valor}>
              {resultado.suma.toLocaleString('es-ES')}
            </Text>
          </View>

          <Text style={styles.labelProducto}>
            Producto de los números pares
          </Text>

          <View style={styles.productoBox}>
            <Text style={styles.producto}>
              {resultado.producto}
            </Text>
          </View>

          <Text style={styles.nota}>
            El producto se muestra completo utilizando
            BigInt para evitar el desbordamiento numérico.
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
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    elevation: 4,
  },
  rango: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  rangoNumeros: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    gap: 25,
  },
  numeroGrande: {
    color: '#2563EB',
    fontSize: 36,
    fontWeight: 'bold',
  },
  separadorRango: {
    color: '#94A3B8',
    fontSize: 25,
  },
  info: {
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 22,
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
    marginBottom: 25,
    elevation: 3,
  },
  subtitulo: {
    fontSize: 20,
    color: '#172554',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  label: {
    color: '#64748B',
    fontSize: 14,
    flex: 1,
  },
  valor: {
    color: '#2563EB',
    fontSize: 20,
    fontWeight: 'bold',
  },
  labelProducto: {
    color: '#334155',
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  productoBox: {
    backgroundColor: '#F1F5F9',
    padding: 12,
    borderRadius: 10,
  },
  producto: {
    color: '#172554',
    fontSize: 13,
    lineHeight: 21,
  },
  nota: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 12,
    lineHeight: 18,
  },
});
