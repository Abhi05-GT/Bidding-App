import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';

interface CarDetailsProps {
  route: any;
  navigation: any;
}

const CarDetails: React.FC<CarDetailsProps> = ({ route, navigation }) => {
  const { car } = route.params; // passed from home_screen.tsx

  const [bidPrice, setBidPrice] = useState<number>(0);
  const [minutes, setMinutes] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Increment bid by 2000
  const incrementBid = () => setBidPrice(prev => prev + 2000);

  // Start timer
  const startTimer = () => {
    if (bidPrice <= 0 || minutes <= 0) {
      Alert.alert('Error', 'Please set a valid price and time.');
      return;
    }
    setSecondsLeft(minutes * 60);
    setTimerRunning(true);
  };

  useEffect(() => {
    let interval: any;
    if (timerRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && timerRunning) {
      setTimerRunning(false);
      Alert.alert('Bidding Finished', 'The bid time has ended.');
      // Here you can navigate to Inspector page or update status
    }
    return () => clearInterval(interval);
  }, [secondsLeft, timerRunning]);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{car.title}</Text>
      <Text style={styles.subtitle}>{car.subtitle}</Text>

      {/* Set Bid Price */}
      <View style={styles.section}>
        <Text style={styles.label}>Set Starting Price (₹)</Text>
        <View style={styles.priceRow}>
          <TextInput
            style={styles.priceInput}
            keyboardType="numeric"
            value={bidPrice.toString()}
            onChangeText={text => setBidPrice(Number(text))}
            placeholder="Enter starting price"
          />
          <TouchableOpacity style={styles.incrementBtn} onPress={incrementBid}>
            <Text style={styles.incrementText}>+2000</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Set Bidding Time */}
      <View style={styles.section}>
        <Text style={styles.label}>Set Bidding Time (Minutes)</Text>
        <TextInput
          style={styles.timeInput}
          keyboardType="numeric"
          value={minutes.toString()}
          onChangeText={text => setMinutes(Number(text))}
          placeholder="Enter minutes"
        />
      </View>

      {/* Start Bid Button */}
      <TouchableOpacity style={styles.startBtn} onPress={startTimer}>
        <Text style={styles.startBtnText}>Start Bidding</Text>
      </TouchableOpacity>

      {/* Timer */}
      {timerRunning && (
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>Time Left: {formatTime(secondsLeft)}</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default CarDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  incrementBtn: {
    marginLeft: 10,
    backgroundColor: '#7b3aed',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  incrementText: {
    color: '#fff',
    fontWeight: '600',
  },
  timeInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  startBtn: {
    backgroundColor: '#2f5c9e',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  startBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  timerContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  timerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#d32f2f',
  },
});
