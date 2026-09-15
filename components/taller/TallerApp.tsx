'use client';

import { useEffect } from 'react';
import './taller.css';
import initTaller from './taller-engine';

/**
 * Mounts the "Mi taller" app. The engine is a self-contained vanilla-JS module
 * that builds the whole UI onto #root, so we just give it the mount point and
 * run it once on the client. It returns a cleanup that stops the timer.
 */
export default function TallerApp() {
  useEffect(() => {
    const cleanup = initTaller();
    return typeof cleanup === 'function' ? cleanup : undefined;
  }, []);

  return <div id="root" />;
}
