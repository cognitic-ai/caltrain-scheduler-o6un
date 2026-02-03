import * as AC from '@bacons/apple-colors';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { Station } from '@/data/stations';

type StationPickerProps = {
  stations: Station[];
  selectedStation: Station | null;
  onSelect: (station: Station) => void;
  label: string;
};

export default function StationPicker({ stations, selectedStation, onSelect, label }: StationPickerProps) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 13, color: AC.secondaryLabel, fontWeight: '600' }}>
          {label}
        </Text>
        <Pressable
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => ({
            backgroundColor: AC.secondarySystemGroupedBackground,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text style={{ fontSize: 17, color: AC.label, fontWeight: '500' }}>
            {selectedStation?.name || 'Select Station'}
          </Text>
        </Pressable>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: AC.systemGroupedBackground }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 16,
            borderBottomWidth: 0.5,
            borderBottomColor: AC.separator,
          }}>
            <Text style={{ fontSize: 17, fontWeight: '600', color: AC.label }}>
              {label}
            </Text>
            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={{ fontSize: 17, color: AC.systemBlue, fontWeight: '600' }}>
                Done
              </Text>
            </Pressable>
          </View>
          <ScrollView contentInsetAdjustmentBehavior="automatic">
            <View style={{ paddingVertical: 8 }}>
              {stations.map((station) => (
                <Pressable
                  key={station.id}
                  onPress={() => {
                    onSelect(station);
                    setModalVisible(false);
                  }}
                  style={({ pressed }) => ({
                    backgroundColor: pressed ? AC.systemGray5 : 'transparent',
                    padding: 16,
                    borderBottomWidth: 0.5,
                    borderBottomColor: AC.separator,
                  })}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                      <Text style={{ fontSize: 17, color: AC.label, fontWeight: '500' }}>
                        {station.name}
                      </Text>
                      <Text style={{ fontSize: 13, color: AC.secondaryLabel, marginTop: 2 }}>
                        Zone {station.zone}
                      </Text>
                    </View>
                    {selectedStation?.id === station.id && (
                      <Text style={{ fontSize: 17, color: AC.systemBlue, fontWeight: '600' }}>
                        ✓
                      </Text>
                    )}
                  </View>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}
