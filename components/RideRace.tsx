'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './RideRace.module.css';

type Phase = 'waiting' | 'locked' | 'done';
type Driver = 'A' | 'B';

const DRIVERS: Driver[] = ['A', 'B'];
const LOCK_DELAY_MS = 600;
const COMMIT_DELAY_MS = 1700;

function describeDriver(phase: Phase, isWinner: boolean) {
  if (phase === 'waiting') return { status: 'Sent', detail: 'Asking for the ride row', tone: 'idle' };
  if (phase === 'locked') {
    return isWinner
      ? { status: 'Locked', detail: 'Holds the row, checks the status', tone: 'win' }
      : { status: 'Waiting', detail: 'Blocked until the first commits', tone: 'idle' };
  }
  return isWinner
    ? { status: '201 Created', detail: 'Ride accepted', tone: 'win' }
    : { status: '409 Conflict', detail: 'Ride is no longer available', tone: 'lose' };
}

export function RideRace() {
  const [phase, setPhase] = useState<Phase>('done');
  const [winner, setWinner] = useState<Driver>('A');
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  function runRace() {
    setPhase('waiting');
    timers.current = [
      window.setTimeout(() => {
        setWinner(Math.random() < 0.5 ? 'A' : 'B');
        setPhase('locked');
      }, LOCK_DELAY_MS),
      window.setTimeout(() => setPhase('done'), COMMIT_DELAY_MS),
    ];
  }

  const isRunning = phase !== 'done';

  return (
    <figure className={styles.panel}>
      <p className={styles.request}>
        <span className={styles.method}>POST</span> /rides/42/accept
      </p>
      <ul className={styles.drivers}>
        {DRIVERS.map((driver) => {
          const { status, detail, tone } = describeDriver(phase, driver === winner);
          return (
            <li key={driver} className={styles.driver} data-tone={tone}>
              <span className={styles.driverName}>Driver {driver}</span>
              <span className={styles.status}>{status}</span>
              <span className={styles.detail}>{detail}</span>
            </li>
          );
        })}
      </ul>
      <p className={styles.ride}>
        Ride 42 <span className={styles.rideStatus}>{isRunning ? 'REQUESTED' : 'ACCEPTED'}</span>
      </p>
      <p className={styles.live} role="status">
        {isRunning ? '' : `Driver ${winner} got the ride. The other driver received 409 Conflict.`}
      </p>
      <button type="button" className={styles.run} onClick={runRace} disabled={isRunning}>
        {isRunning ? 'Running' : 'Send both requests again'}
      </button>
      <figcaption className={styles.caption}>
        Two drivers accept the same ride. A simulation of the row lock behind the driver app I built for <a href="#projects">Bhorsha</a>.
      </figcaption>
    </figure>
  );
}
