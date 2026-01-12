import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import RNBootSplash from "react-native-bootsplash";
import { store, persistor } from "./src/store";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  useEffect(() => {
    // Hide splash after first render (and persist rehydration)
    const t = setTimeout(() => RNBootSplash.hide({ fade: true }), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
}
