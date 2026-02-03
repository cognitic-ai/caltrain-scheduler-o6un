import * as AC from '@bacons/apple-colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Stack } from 'expo-router/stack';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import StationPicker from '@/components/station-picker';
import { getTrains, ServiceType, STATIONS, Station, Train } from '@/data/stations';

export default function ScheduleRoute() {
  const [fromStation, setFromStation] = useState<Station | null>(null);
  const [toStation, setToStation] = useState<Station | null>(null);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const trains = fromStation && toStation ? getTrains(fromStation.id, toStation.id, date) : [];

  const handleSwapStations = () => {
    const temp = fromStation;
    setFromStation(toStation);
    setToStation(temp);
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Caltrain Schedule' }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ backgroundColor: AC.systemGroupedBackground }}
      >
        <View style={{ padding: 16, gap: 16 }}>
          {/* Station Selection */}
          <View style={{
            backgroundColor: AC.systemBackground,
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 16,
            gap: 16,
          }}>
            <StationPicker
              stations={STATIONS}
              selectedStation={fromStation}
              onSelect={setFromStation}
              label="From"
            />

            <View style={{ alignItems: 'center' }}>
              <Pressable
                onPress={handleSwapStations}
                style={({ pressed }) => ({
                  backgroundColor: AC.systemBlue,
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text style={{ fontSize: 20, color: 'white' }}>⇅</Text>
              </Pressable>
            </View>

            <StationPicker
              stations={STATIONS}
              selectedStation={toStation}
              onSelect={setToStation}
              label="To"
            />

            {/* Date Picker */}
            <View style={{ gap: 8 }}>
              <Text style={{ fontSize: 13, color: AC.secondaryLabel, fontWeight: '600' }}>
                Date
              </Text>
              <Pressable
                onPress={() => setShowDatePicker(true)}
                style={({ pressed }) => ({
                  backgroundColor: AC.secondarySystemGroupedBackground,
                  padding: 16,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text style={{ fontSize: 17, color: AC.label, fontWeight: '500' }}>
                  {date.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </Text>
              </Pressable>
            </View>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="spinner"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) {
                    setDate(selectedDate);
                  }
                }}
              />
            )}
          </View>

          {/* Train Results */}
          {fromStation && toStation && trains.length > 0 && (
            <View style={{ gap: 12 }}>
              <Text style={{ fontSize: 13, color: AC.secondaryLabel, fontWeight: '600', paddingHorizontal: 4 }}>
                AVAILABLE TRAINS
              </Text>
              {trains.map((train) => (
                <TrainCard key={train.number} train={train} />
              ))}
            </View>
          )}

          {fromStation && toStation && trains.length === 0 && (
            <View style={{
              backgroundColor: AC.systemBackground,
              borderRadius: 16,
              borderCurve: 'continuous',
              padding: 24,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 17, color: AC.secondaryLabel, textAlign: 'center' }}>
                No trains available for this time.{'\n'}Try a different time of day.
              </Text>
            </View>
          )}

          {(!fromStation || !toStation) && (
            <View style={{
              backgroundColor: AC.systemBackground,
              borderRadius: 16,
              borderCurve: 'continuous',
              padding: 24,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 17, color: AC.secondaryLabel, textAlign: 'center' }}>
                Select departure and arrival stations to view schedule
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
}

function TrainCard({ train }: { train: Train }) {
  const serviceColors: Record<ServiceType, string> = {
    local: AC.systemGray,
    limited: AC.systemOrange,
    express: AC.systemRed,
  };

  const serviceLabels: Record<ServiceType, string> = {
    local: 'Local',
    limited: 'Limited',
    express: 'Express',
  };

  return (
    <View style={{
      backgroundColor: AC.systemBackground,
      borderRadius: 16,
      borderCurve: 'continuous',
      padding: 16,
      gap: 12,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 13, color: AC.secondaryLabel, fontWeight: '600' }}>
            TRAIN {train.number}
          </Text>
          <View style={{
            marginTop: 4,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            borderCurve: 'continuous',
            backgroundColor: serviceColors[train.serviceType],
            alignSelf: 'flex-start',
          }}>
            <Text style={{ fontSize: 11, color: 'white', fontWeight: '700' }}>
              {serviceLabels[train.serviceType].toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 13, color: AC.secondaryLabel }}>Departs</Text>
          <Text style={{ fontSize: 24, color: AC.label, fontWeight: '600', fontVariant: ['tabular-nums'] }}>
            {train.departureTime}
          </Text>
        </View>

        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={{ fontSize: 20, color: AC.secondaryLabel }}>→</Text>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontSize: 13, color: AC.secondaryLabel }}>Arrives</Text>
          <Text style={{ fontSize: 24, color: AC.label, fontWeight: '600', fontVariant: ['tabular-nums'] }}>
            {train.arrivalTime}
          </Text>
        </View>
      </View>
    </View>
  );
}
