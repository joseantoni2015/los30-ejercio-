
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Ejercicio32() {
  const claves = [
    'tienes',
    'que ser',
    'invitado',
    'para',
    'ingresar',
  ];

  const [paso, setPaso] = useState(0);
  const [respuesta, setRespuesta] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState('');

  const verificarClave = () => {
    if (respuesta.trim().toLowerCase() !== claves[paso]) {
      setMensaje('TE EQUIVOCASTE DE FIESTA');
      setEstado('error');
      return;
    }

    if (paso === 4) {
      setMensaje('BIENVENIDO A LA FIESTA');
      setEstado('exito');
      return;
    }

    setPaso(paso + 1);
    setRespuesta('');
    setMensaje('Clave correcta. Continúa con la siguiente.');
    setEstado('correcto');
  };

  const reiniciar = () => {
    setPaso(0);
    setRespuesta('');
    setMensaje('');
    setEstado('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>🎉 Fiesta de Braulio</Text>

      <Text style={styles.subtitulo}>
        Control de acceso
      </Text>

      <Text style={styles.descripcion}>
        Para ingresar a la fiesta debes introducir
        correctamente las cinco claves.
      </Text>

      {estado !== 'error' && estado !== 'exito' && (
        <>
          <View style={styles.progreso}>
            <Text style={styles.progresoTexto}>
              Clave {paso + 1} de 5
            </Text>
          </View>

          <Text style={styles.label}>
            Ingrese la {paso + 1}ª clave:
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Escriba la clave"
            value={respuesta}
            onChangeText={setRespuesta}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity
            style={styles.boton}
            onPress={verificarClave}
          >
            <Text style={styles.textoBoton}>
              Verificar clave
            </Text>
          </TouchableOpacity>
        </>
      )}

      {mensaje !== '' && (
        <View
          style={[
            styles.resultado,
            estado === 'error' && styles.resultadoError,
            estado === 'exito' && styles.resultadoExito,
          ]}
        >
          <Text style={styles.mensaje}>
            {mensaje}
          </Text>
        </View>
      )}

      {(estado === 'error' || estado === 'exito') && (
        <TouchableOpacity
          style={styles.botonReiniciar}
          onPress={reiniciar}
        >
          <Text style={styles.textoBoton}>
            Volver a intentar
          </Text>
        </TouchableOpacity>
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
    fontSize: 27,
    fontWeight: 'bold',
    color: '#173B70',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  descripcion: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  progreso: {
    backgroundColor: '#E1EAF8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
  },
  progresoTexto: {
    textAlign: 'center',
    color: '#173B70',
    fontWeight: 'bold',
    fontSize: 18,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 16,
    fontSize: 17,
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
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultado: {
    padding: 22,
    borderRadius: 12,
    marginTop: 25,
  },
  resultadoError: {
    backgroundColor: '#FCE4E4',
  },
  resultadoExito: {
    backgroundColor: '#DDF5E5',
  },
  mensaje: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222',
  },
  botonReiniciar: {
    backgroundColor: '#555',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
});
