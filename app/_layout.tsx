import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    CodystarRegular: require("../assets/fonts/Codystar-Regular.ttf"),
    CodystarLight: require("../assets/fonts/Codystar-Light.ttf"),
    OreganoItalic: require("../assets/fonts/Oregano-Italic.ttf"),
    OreganoRegular: require("../assets/fonts/Oregano-Regular.ttf"),
    Copse: require("../assets/fonts/Copse-Regular.ttf"),
    HiMelodyRegular: require("../assets/fonts/HiMelody-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView className='bg-primary h-full'>
      <StatusBar style="light" />
      <Stack screenOptions={{
        headerShown: false,
      }}>

        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
        <Stack.Screen name="index" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </SafeAreaView>
  );
}
