import Trace from './trace';
import { homeMetadata, schemas } from './seo';
import './portfolio.css';
import './trace.css';
import './motion.css';

export const metadata = homeMetadata;

export default function Page() {
  return (
    <div className="vg">
      {schemas.map((schema) => (
        <script
          key={schema['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
      <Trace />
    </div>
  );
}
