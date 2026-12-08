import TravelMaximizers from './components/TravelMaximizers';
import JapanPage from './pages/JapanPage';
import NotFound from './pages/NotFound';

export default function App({ page, language }) {
  if (page === 'notFound') return <NotFound />;
  if (page === 'japan') return <JapanPage language={language} />;
  return <TravelMaximizers language={language} />;
}
