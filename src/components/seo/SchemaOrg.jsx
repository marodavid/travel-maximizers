import { Helmet } from 'react-helmet-async';
import { getConsultancySchema } from '../../utils/schema';

export default function SchemaOrg({ language, translations }) {
  const schema = getConsultancySchema(language, translations);
  return <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>;
}
