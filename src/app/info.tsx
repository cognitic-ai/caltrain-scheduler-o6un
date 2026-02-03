import * as AC from '@bacons/apple-colors';
import { ScrollView, Text, View } from "react-native";

export default function InfoRoute() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: AC.systemGroupedBackground }}
    >
      <View style={{ padding: 16, gap: 16 }}>
        <View style={{
          backgroundColor: AC.systemBackground,
          borderRadius: 16,
          borderCurve: 'continuous',
          padding: 20,
          gap: 12,
        }}>
          <Text style={{ fontSize: 28, color: AC.label, fontWeight: '700' }}>
            Caltrain Schedule
          </Text>
          <Text style={{ fontSize: 17, color: AC.secondaryLabel, lineHeight: 24 }}>
            View train schedules between stations along the Caltrain corridor from San Francisco to San Jose.
          </Text>
        </View>

        <View style={{
          backgroundColor: AC.systemBackground,
          borderRadius: 16,
          borderCurve: 'continuous',
          padding: 20,
          gap: 16,
        }}>
          <Text style={{ fontSize: 20, color: AC.label, fontWeight: '600' }}>
            Service Types
          </Text>

          <View style={{ gap: 12 }}>
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <View style={{
                  backgroundColor: AC.systemRed,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  borderCurve: 'continuous',
                }}>
                  <Text style={{ fontSize: 11, color: 'white', fontWeight: '700' }}>EXPRESS</Text>
                </View>
              </View>
              <Text style={{ fontSize: 15, color: AC.secondaryLabel, lineHeight: 22 }}>
                Limited stops at major stations for fastest travel times
              </Text>
            </View>

            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <View style={{
                  backgroundColor: AC.systemOrange,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  borderCurve: 'continuous',
                }}>
                  <Text style={{ fontSize: 11, color: 'white', fontWeight: '700' }}>LIMITED</Text>
                </View>
              </View>
              <Text style={{ fontSize: 15, color: AC.secondaryLabel, lineHeight: 22 }}>
                Skip some stations for faster service
              </Text>
            </View>

            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <View style={{
                  backgroundColor: AC.systemGray,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  borderCurve: 'continuous',
                }}>
                  <Text style={{ fontSize: 11, color: 'white', fontWeight: '700' }}>LOCAL</Text>
                </View>
              </View>
              <Text style={{ fontSize: 15, color: AC.secondaryLabel, lineHeight: 22 }}>
                Stops at all stations along the route
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
