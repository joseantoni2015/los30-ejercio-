
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function EjercicioDeportes() {
  const [contador, setContador] = useState(0);
  const [vole, setVole] = useState(0);
  const [fut, setFut] = useState(0);
  const [basq, setBasq] = useState(0);
  const [aje, setAje] = useState(0);
  const [mensaje, setMensaje] = useState('');

  const registrarDeporte = (deporte: string) => {
    if (contador >= 400) return;

    switch (deporte) {
      case 'voley':
        setVole(vole + 1);
        break;
      case 'futbol':
        setFut(fut + 1);
        break;
      case 'basquet':
        setBasq(basq + 1);
        break;
      case 'ajedrez':
        setAje(aje + 1);
        break;
    }

    setContador(contador + 1);
    setMensaje(
      `Deporte registrado correctamente. Persona ${contador + 1} de 400.`
    );
  };

  const reiniciar = () => {
    setContador(0);
    setVole(0);
    setFut(0);
    setBasq(0);
    setAje(0);
    setMensaje('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Clasificación de deportes</Text>

      <Text style={styles.descripcion}>
        Registra el deporte que practica cada persona.
      </Text>

      <View style={styles.progreso}>
        <Text style={styles.progresoTexto}>
          Personas registradas
        </Text>
        <Text style={styles.numero}>
          {contador} / 400
        </Text>
        <View style={styles.barra}>
          <View
            style={[styles.barraInterna, {
              width: `${(contador / 400) * 100}%`
            }]}
          />
        </View>
      </View>

      <Text style={styles.subtitulo}>Seleccione un deporte</Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => registrarDeporte('voley')}
        disabled={contador >= 400}
      >
        <Text style={styles.textoBoton}>🏐 Vóley</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => registrarDeporte('futbol')}
        disabled={contador >= 400}
      >
        <Text style={styles.textoBoton}>⚽ Fútbol</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => registrarDeporte('basquet')}
        disabled={contador >= 400}
      >
        <Text style={styles.textoBoton}>🏀 Básquet</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => registrarDeporte('ajedrez')}
        disabled={contador >= 400}
      >
        <Text style={styles.textoBoton}>♟️ Ajedrez</Text>
      </TouchableOpacity>

      {mensaje !== '' && (
        <Text style={styles.mensaje}>{mensaje}</Text>
      )}

      {contador === 400 && (
        <Text style={styles.completado}>
          ¡Clasificación de las 400 personas completada!
        </Text>
      )}

      <View style={styles.resultados}>
        <Text style={styles.subtitulo}>Resultados de clasificación</Text>

        <Text style={styles.resultado}>🏐 Cantidad de vóley: {vole}</Text>
        <Text style={styles.resultado}>⚽ Cantidad de fútbol: {fut}</Text>
        <Text style={styles.resultado}>🏀 Cantidad de básquet: {basq}</Text>
        <Text style={styles.resultado}>♟️ Cantidad de ajedrez: {aje}</Text>

        <Text style={styles.total}>
          Total registrado: {contador}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.botonReiniciar}
        onPress={reiniciar}
      >
        <Text style={styles.textoBoton}>Reiniciar clasificación</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 22,
    backgroundColor: '#F4F6FA',
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
    marginVertical: 15,
  },
  descripcion: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  progreso: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 25,
  },
  progresoTexto: {
    fontSize: 16,
    color: '#555',
  },
  numero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#173B70',
    marginVertical: 8,
  },
  barra: {
    height: 10,
    backgroundColor: '#DDD',
    borderRadius: 10,
    overflow: 'hidden',
  },
  barraInterna: {
    height: 10,
    backgroundColor: '#16803C',
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#173B70',
    marginBottom: 15,
  },
  boton: {
    backgroundColor: '#173B70',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 17,
  },
  mensaje: {
    color: '#16803C',
    textAlign: 'center',
    marginVertical: 12,
  },
  completado: {
    color: '#16803C',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  resultados: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  resultado: {
    fontSize: 16,
    color: '#333',
    marginVertical: 8,
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#173B70',
    marginTop: 15,
  },
  botonReiniciar: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
});
