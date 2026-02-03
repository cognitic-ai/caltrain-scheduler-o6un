export type Station = {
  id: string;
  name: string;
  zone: number;
};

export const STATIONS: Station[] = [
  { id: 'sf', name: 'San Francisco', zone: 1 },
  { id: '22nd', name: '22nd Street', zone: 1 },
  { id: 'bayshore', name: 'Bayshore', zone: 1 },
  { id: 'sbruno', name: 'South San Francisco', zone: 2 },
  { id: 'sanbruno', name: 'San Bruno', zone: 2 },
  { id: 'millbrae', name: 'Millbrae', zone: 2 },
  { id: 'broadway', name: 'Broadway', zone: 2 },
  { id: 'burlingame', name: 'Burlingame', zone: 2 },
  { id: 'sanmateo', name: 'San Mateo', zone: 2 },
  { id: 'haywardpark', name: 'Hayward Park', zone: 2 },
  { id: 'hillsdale', name: 'Hillsdale', zone: 3 },
  { id: 'belmont', name: 'Belmont', zone: 3 },
  { id: 'sancarlos', name: 'San Carlos', zone: 3 },
  { id: 'redwoodcity', name: 'Redwood City', zone: 3 },
  { id: 'menlopark', name: 'Menlo Park', zone: 3 },
  { id: 'paloalto', name: 'Palo Alto', zone: 4 },
  { id: 'californiaave', name: 'California Avenue', zone: 4 },
  { id: 'sunnyvale', name: 'Sunnyvale', zone: 4 },
  { id: 'mountainview', name: 'Mountain View', zone: 4 },
  { id: 'sanantonio', name: 'San Antonio', zone: 5 },
  { id: 'santaclara', name: 'Santa Clara', zone: 5 },
  { id: 'lawrence', name: 'Lawrence', zone: 5 },
  { id: 'sanjose', name: 'San Jose Diridon', zone: 6 },
  { id: 'tamien', name: 'Tamien', zone: 6 },
];

export type ServiceType = 'local' | 'limited' | 'express';

export type Train = {
  number: string;
  departureTime: string;
  arrivalTime: string;
  serviceType: ServiceType;
  direction: 'northbound' | 'southbound';
};

// Sample schedule data
export function getTrains(
  from: string,
  to: string,
  date: Date
): Train[] {
  const fromIndex = STATIONS.findIndex(s => s.id === from);
  const toIndex = STATIONS.findIndex(s => s.id === to);

  if (fromIndex === -1 || toIndex === -1) return [];

  const direction = fromIndex < toIndex ? 'southbound' : 'northbound';
  const distance = Math.abs(toIndex - fromIndex);

  // Generate sample trains throughout the day
  const trains: Train[] = [];
  const hour = date.getHours();

  // Morning trains (5 AM - 10 AM)
  if (hour >= 5 && hour < 10) {
    trains.push(
      { number: '101', departureTime: '6:15 AM', arrivalTime: '7:05 AM', serviceType: 'limited', direction },
      { number: '103', departureTime: '6:45 AM', arrivalTime: '7:40 AM', serviceType: 'local', direction },
      { number: '105', departureTime: '7:15 AM', arrivalTime: '8:00 AM', serviceType: 'express', direction },
      { number: '107', departureTime: '7:45 AM', arrivalTime: '8:40 AM', serviceType: 'local', direction },
      { number: '109', departureTime: '8:15 AM', arrivalTime: '9:05 AM', serviceType: 'limited', direction },
      { number: '111', departureTime: '8:45 AM', arrivalTime: '9:40 AM', serviceType: 'local', direction },
      { number: '113', departureTime: '9:15 AM', arrivalTime: '10:05 AM', serviceType: 'limited', direction },
    );
  }

  // Midday trains (10 AM - 3 PM)
  if (hour >= 10 && hour < 15) {
    trains.push(
      { number: '201', departureTime: '10:15 AM', arrivalTime: '11:20 AM', serviceType: 'local', direction },
      { number: '203', departureTime: '11:15 AM', arrivalTime: '12:20 PM', serviceType: 'local', direction },
      { number: '205', departureTime: '12:15 PM', arrivalTime: '1:20 PM', serviceType: 'local', direction },
      { number: '207', departureTime: '1:15 PM', arrivalTime: '2:20 PM', serviceType: 'local', direction },
      { number: '209', departureTime: '2:15 PM', arrivalTime: '3:20 PM', serviceType: 'local', direction },
    );
  }

  // Evening trains (3 PM - 8 PM)
  if (hour >= 15 && hour < 20) {
    trains.push(
      { number: '301', departureTime: '3:15 PM', arrivalTime: '4:05 PM', serviceType: 'limited', direction },
      { number: '303', departureTime: '3:45 PM', arrivalTime: '4:40 PM', serviceType: 'local', direction },
      { number: '305', departureTime: '4:15 PM', arrivalTime: '5:00 PM', serviceType: 'express', direction },
      { number: '307', departureTime: '4:45 PM', arrivalTime: '5:40 PM', serviceType: 'local', direction },
      { number: '309', departureTime: '5:15 PM', arrivalTime: '6:05 PM', serviceType: 'limited', direction },
      { number: '311', departureTime: '5:45 PM', arrivalTime: '6:40 PM', serviceType: 'local', direction },
      { number: '313', departureTime: '6:15 PM', arrivalTime: '7:05 PM', serviceType: 'limited', direction },
      { number: '315', departureTime: '6:45 PM', arrivalTime: '7:40 PM', serviceType: 'local', direction },
    );
  }

  // Late evening (8 PM - midnight)
  if (hour >= 20 || hour < 5) {
    trains.push(
      { number: '401', departureTime: '8:15 PM', arrivalTime: '9:20 PM', serviceType: 'local', direction },
      { number: '403', departureTime: '9:15 PM', arrivalTime: '10:20 PM', serviceType: 'local', direction },
      { number: '405', departureTime: '10:15 PM', arrivalTime: '11:20 PM', serviceType: 'local', direction },
    );
  }

  return trains;
}
