import { useMainStore } from './store/mainStore';
import InitialScreen from './components/InitialScreen';
import MainScreen from './components/MainScreen';

function App() {
  const currentScreen = useMainStore((state) => state.currentScreen);

  return (
    <>
      {currentScreen === 'initial' && <InitialScreen />}
      {currentScreen === 'main' && <MainScreen />}
    </>
  );
}

export default App;
