import { Suspense, lazy } from 'react';
import './App.css';
import ErrorBoundary from './Components/ErrorBoundary';
import Loadingscreen from './Components/Loadingscreen';
import Herosection from './Components/Herosection';
import Music from './Components/Music';
import Count from './Components/count';

// Lazy load components for better performance
const Gallery = lazy(() => import('./Components/Gallery'));
const Memories = lazy(() => import('./Components/memories'));
const Letter = lazy(() => import('./Components/Letter'));
const Timeline = lazy(() => import('./Components/timeline'));
const Video = lazy(() => import('./Components/video'));
const Thankyou = lazy(() => import('./Components/thankyou'));
const Footer = lazy(() => import('./Components/footer'));

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <Loadingscreen />
        <Herosection />
        <Music />
        <Count />
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Gallery />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Memories />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Letter />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Timeline />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Video />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Thankyou />
        </Suspense>
        <Suspense fallback={<div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>}>
          <Footer />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

export default App;

