import { Navigate, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, iosTransitionAnimation, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from '@ionic/react-router';
import { useEffect } from "react";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Settings from "./pages/Settings";
import Edit from "./pages/Edit";
import About from "./pages/About";

import "./lib/Darkmode";
import AppTour from "./components/AppTour";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/* Theme variables */
import "./theme/variables.css";
import { Preferences } from "@capacitor/preferences";
import key from "./lib/storageKey.json";
import { useState } from "react";
import { on, off } from "./lib/Events";
import { useTranslation } from "react-i18next";
import Share from "./pages/Share";
import AppUrlListener from './pages/AppUrlListener';
import Backup from "./pages/Backup";

// Ionic setup
setupIonicReact({
  mode: "ios",
  // Workaround: Ionic 9 + React Router v6 的預設轉場動畫異常，
  // 明確指定 iOS 轉場動畫。
  navAnimation: iosTransitionAnimation,
});

function App() {
  const { t, i18n } = useTranslation();
  const getCountdownOrUp = () => {
    let local = localStorage.getItem("countdownOrUp")
    console.log()
    if (local !== null){
      return "countup"
    } else {
      return "countdown"
    }
  }
  const [countdownOrUp, setCountdownOrUp] = useState(() => getCountdownOrUp());
  const [view, setView] = useState("days");
  const [accentColor, setAccentColor] = useState<string>("primary");
  const [textColor, setTextColor] = useState<string>("");
  const [firstTime, setFirstTime] = useState<boolean>(false);
  const [relative, setRelative] = useState<boolean>(false)

  const getRelativeMode = async () => {
    const { value } = await Preferences.get({ key: key.relative });
    if (value === "true") {
      setRelative(true);
    } else {
      setRelative(false);
    }
  }

  // Restore accent color
  const getAccentColor = async () => {
    const { value } = await Preferences.get({ key: key.accent });
    if (value != null) {
      setAccentColor(value);
    }
  };
  // Restore text color
  const getTextColor = async () => {
    const { value } = await Preferences.get({ key: key.textColor });
    if (value != null) {
      setTextColor(value);
    } else {
      setTextColor("");
    }
  };

  // Show welcome modal if it's first time
  const getFirstTime = async () => {
    const { value } = await Preferences.get({ key: key.firstTime });
    if (value == null) {
      setFirstTime(true);
      await Preferences.set({
        key: key.firstTime,
        value: "false",
      });
    }
  };

  useEffect(() => {
    // Restore settings
    getAccentColor();
    getTextColor();
    getFirstTime();
    getRelativeMode();
  }, []);

  useEffect(() => {
    const handleAccentChange = () => getAccentColor();
    const handleTextChange = () => getTextColor();
    const handleFirstChange = () => getFirstTime();
    const handleRelativeChange = () => getRelativeMode();

    on("countdate_accent:change", handleAccentChange);
    on("countdate_text:change", handleTextChange);
    on("countdate_first:change", handleFirstChange);
    on("countdate_relative:change", handleRelativeChange);

    return () => {
      off("countdate_accent:change", handleAccentChange);
      off("countdate_text:change", handleTextChange);
      off("countdate_first:change", handleFirstChange);
      off("countdate_relative:change", handleRelativeChange);
    };
  }, []);

  return (
    <IonApp>
      <IonReactRouter>
        <AppUrlListener />
        <AppTour
          modal={firstTime}
          setModal={setFirstTime}
          color={accentColor}
        />
        <IonRouterOutlet>
          <Route path="/home" element={<Home accent={accentColor} textColor={textColor} count={countdownOrUp} setCount={setCountdownOrUp} view={view} setView={setView} relative={relative} />} />
          <Route path="/add" element={<Add accent={accentColor} />} />
          <Route path="/settings" element={<Settings accent={accentColor} setView={setView} />} />
          <Route path="/edit" element={<Edit accent={accentColor} textColor={textColor} count={countdownOrUp} setCount={setCountdownOrUp} />} />
          <Route path="/about" element={<About accent={accentColor} />} />
          <Route path="/backup" element={<Backup accent={accentColor} />} />
          <Route path="/share" element={<Share accent={accentColor} />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
