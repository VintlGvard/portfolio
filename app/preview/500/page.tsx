'use client';

import { useState } from 'react';
import ErrorView from '@/app/error';

export default function PreviewErrorPage() {
  const [resetCount, setResetCount] = useState(0);

  const mockError = Object.assign(
    new Error('FatalException: Runtime panic in component pipeline. Socket connection dropped.'),
    { digest: '0x7F_CRITICAL_PANIC_PREVIEW' }
  );

  return (
    <ErrorView
      key={resetCount}
      error={mockError}
      reset={() => setResetCount((c) => c + 1)}
    />
  );
}
