import TravelMaximizers from './components/TravelMaximizers';
import NotFound from './pages/NotFound';

export default function App({ page, language }) {
  if (page === 'notFound') return <NotFound />;
  return <TravelMaximizers language={language} />;
}
