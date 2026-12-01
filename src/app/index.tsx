import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Practica1 from '@/pratica1';
import Practica2 from '@/pratica2';
import Practica3 from '@/patricia3';
import Practica4 from '@/patrica4';
import Practica5 from '@/pratica5';
import Practica6 from '@/praticas6';
import Practica7 from '@/patri7';
import Practica8 from '@/prati8';
import Practica9 from '@/prati9';
import Practica10 from '@/patri10';
import Practica11 from '@/pratica11';
import Practica12 from '@/pratica12';
import Practica13 from '@/pratica13';
import Practica14 from '@/pratica14';
import Practica15 from '@/pratica15';
import Practica16 from '@/pratica16';
import Practica17 from '@/pratica17';
import Practica18 from '@/pratica18';
import Practica19 from '@/pratica19';
import Practica20 from '@/pratica20';
import Practica21 from '@/pratica21';
import Practica22 from '@/pratica22';
import Practica23 from '@/pratica23';
import Practica24 from '@/pratica24';
import Practica25 from '@/pratica25';
import Practica26 from '@/pratica26';
import Practica27 from '@/pratica27';
import Practica28 from '@/pratica28';
import Practica29 from '@/pratica29';
import Practica30 from '@/pratica30';

type PracticaSeleccionada =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
  | 24
  | 25
  | 26
  | 27
  | 28
  | 29
  | 30;

const practicas: Record<PracticaSeleccionada, () => React.JSX.Element> = {
  1: Practica1,
  2: Practica2,
  3: Practica3,
  4: Practica4,
  5: Practica5,
  6: Practica6,
  7: Practica7,
  8: Practica8,
  9: Practica9,
  10: Practica10,
  11: Practica11,
  12: Practica12,
  13: Practica13,
  14: Practica14,
  15: Practica15,
  16: Practica16,
  17: Practica17,
  18: Practica18,
  19: Practica19,
  20: Practica20,
  21: Practica21,
  22: Practica22,
  23: Practica23,
  24: Practica24,
  25: Practica25,
  26: Practica26,
  27: Practica27,
  28: Practica28,
  29: Practica29,
  30: Practica30,
};

export default function HomeScreen() {
  const [practicaSeleccionada, setPracticaSeleccionada] =
    useState<PracticaSeleccionada | null>(null);

  if (practicaSeleccionada !== null) {
    const Practica = practicas[practicaSeleccionada];

    return (
      <ThemedView style={styles.container}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setPracticaSeleccionada(null)}
          style={styles.backButton}
        >
          <ThemedText type="link">← Volver a las prácticas</ThemedText>
        </Pressable>
        <View style={styles.practice}>
          <Practica />
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Prácticas
        </ThemedText>
        {Object.keys(practicas).map((numero) => {
          const practica = Number(numero) as PracticaSeleccionada;

          return (
            <Pressable
              key={practica}
              accessibilityRole="button"
              onPress={() => setPracticaSeleccionada(practica)}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.pressed,
              ]}
            >
              <ThemedText style={styles.buttonText}>
                Práctica {practica}
              </ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    gap: 12,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: 16,
  },
  practice: {
    flex: 1,
  },
});
