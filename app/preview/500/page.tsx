'use client';

import { useState } from 'react';
import ErrorView from '@/app/error';

const MOCK_ERROR = Object.assign(
  new Error('FatalException: Runtime panic in component pipeline. Socket connection dropped.'),
  { digest: '0x7F_CRITICAL_PANIC_PREVIEW' }
);

export default function PreviewErrorPage() {
  const [resetCount, setResetCount] = useState(0);

  return (
    <ErrorView
      key={resetCount}
      error={MOCK_ERROR}
      reset={() => setResetCount((c) => c + 1)}
    />
  );
}
