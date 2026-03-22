import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './theme.provider';
import { SseProvider } from './sse.provider';
import type { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps): JSX.Element {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SseProvider>
          {children}
        </SseProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
