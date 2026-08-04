import '../styles/globals.css';
import { AppProvider } from '../store/state';
import { ThemeProvider } from '../context/ThemeContext';
import { AudioProvider } from '../context/AudioContext';
import { NotificationProvider } from '../context/NotificationContext';
import { ToastProvider } from '../components/ui/Toast';
import SoundscapePlayer from '../components/ui/SoundscapePlayer';
import NotificationDrawer from '../components/ui/NotificationDrawer';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <AudioProvider>
        <NotificationProvider>
          <ToastProvider>
            <AppProvider>
              <div className="bg-blob bg-blob-1" />
              <div className="bg-blob bg-blob-2" />
              <Component {...pageProps} />
              <SoundscapePlayer />
              <NotificationDrawer />
            </AppProvider>
          </ToastProvider>
        </NotificationProvider>
      </AudioProvider>
    </ThemeProvider>
  );
}
