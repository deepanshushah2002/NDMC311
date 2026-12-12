import { useEffect } from 'react';
import { mountReportEngine } from '../engine/reportEngine';

/** Attaches the report engine to the tool markup after it is in the DOM and cleans up on unmount. */
export default function useReportEngine(variant) {
  useEffect(() => {
    const dispose = mountReportEngine({ variant });
    return dispose;
  }, [variant]);
}
