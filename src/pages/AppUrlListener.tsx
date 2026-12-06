import { App, URLOpenListenerEvent } from "@capacitor/app";
import { useEffect } from "react";
import { useIonRouter } from "@ionic/react";

const AppUrlListener: React.FC<any> = () => {
  const router = useIonRouter();
  useEffect(() => {
    App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
      // Example url: https://beerswift.app/tabs/tab2
      // slug = /tabs/tab2
      const slug = event.url.split('app').pop();
      console.log(slug)
      if (slug) {
        router.push(`${slug.split("?")[0]}?${slug.split("?")[1]}`);
      }
      // If no match, do nothing - let regular routing
      // logic take over
    });
  }, []);

  return null;
};

export default AppUrlListener;
