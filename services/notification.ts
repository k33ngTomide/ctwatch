import Toast from 'react-native-root-toast';

type ToastType = 'success' | 'error' | 'info';

const colors = {
  success: '#E50914', // CTWatch Red
  error: '#ef4444',   // Standard Red
  info: '#27272a',    // Zinc-800
};

export const notify = (message: string, type: ToastType = 'success') => {
  Toast.show(message, {
    duration: Toast.durations.SHORT,
    position: Toast.positions.TOP + 50, // Avoid overlapping the notch/status bar
    shadow: true,
    animation: true,
    hideOnPress: true,
    delay: 0,
    backgroundColor: colors[type],
    textColor: '#ffffff',
    opacity: 1,
    containerStyle: {
      borderRadius: 20,
      paddingHorizontal: 20,
    },
  });
};