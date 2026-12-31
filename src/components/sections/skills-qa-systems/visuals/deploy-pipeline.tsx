import 'react-isokit/styles.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Cursor,
  Flight,
  Glow,
  Plate,
  Press,
  Signal,
  curve,
  path,
  playSound,
  useDemoTap,
  type Box3,
  type Vec3,
} from 'react-isokit';

type StageKey = 'idle' | 'build' | 'test' | 'ship' | 'live' | 'rollback';

const BASE_BOX: Box3 = { x: -10, y: -12, z: -12, w: 238, d: 132, h: 12 };
const BUILD_POD: Box3 = { x: 8, y: 12, z: 0, w: 54, d: 52, h: 20 };
const TEST_POD: Box3 = { x: 82, y: 12, z: 0, w: 54, d: 52, h: 20 };
const SHIP_POD: Box3 = { x: 156, y: 12, z: 0, w: 54, d: 52, h: 20 };

const DEPLOY_BTN: Box3 = { x: 26, y: 80, z: 0, w: 76, d: 28, h: 11 };
const ROLLBACK_BTN: Box3 = { x: 116, y: 80, z: 0, w: 76, d: 28, h: 11 };

const FIT_ITEMS: readonly Box3[] = [
  BASE_BOX,
  BUILD_POD,
  TEST_POD,
  SHIP_POD,
  DEPLOY_BTN,
  ROLLBACK_BTN,
];

const CABLE_BUILD_TEST: Vec3[] = curve(
  [62, 38, 10],
  [68, 38, 10],
  [76, 38, 10],
  [82, 38, 10],
  10,
);
const CABLE_TEST_SHIP: Vec3[] = curve(
  [136, 38, 10],
  [142, 38, 10],
  [150, 38, 10],
  [156, 38, 10],
  10,
);
const CABLE_DEPLOY_FEED: Vec3[] = curve(
  [64, 80, 5],
  [64, 72, 1],
  [35, 72, 1],
  [35, 64, 10],
  12,
);
const CABLE_ROLLBACK_FEED: Vec3[] = curve(
  [154, 80, 5],
  [154, 72, 1],
  [183, 72, 1],
  [183, 64, 10],
  12,
);

const STAGE_LABEL: Record<StageKey, string> = {
  idle: 'READY · V2.4',
  build: 'BUILDING...',
  test: 'TESTING...',
  ship: 'SHIPPING...',
  live: 'DEPLOYED · LIVE',
  rollback: 'ROLLED BACK',
};

export function DeployPipeline() {
  const [stage, setStage] = useState<StageKey>('idle');
  const [runId, setRunId] = useState(0);
  const [flightRoute, setFlightRoute] = useState<'none' | 'bt' | 'ts' | 'rb'>('none');
  const timersRef = useRef<number[]>([]);
  const soundStopsRef = useRef<Array<() => void>>([]);
  const userTriggeredRef = useRef(false);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const stopAllSounds = useCallback(() => {
    for (const stop of soundStopsRef.current) {
      try {
        stop();
      } catch {
        // Ignore already-stopped audio handles
      }
    }
    soundStopsRef.current = [];
  }, []);

  const safePlay = useCallback(
    (name: Parameters<typeof playSound>[0], userTriggered: boolean) => {
      // Strictly gate audio to explicit user interactions (never on mount or auto-demo taps)
      if (!userTriggered) return;
      try {
        const stop = playSound(name);
        if (typeof stop === 'function') {
          soundStopsRef.current.push(stop);
        }
      } catch {
        // Audio context unavailable or blocked
      }
    },
    [],
  );

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const runDeploy = useCallback(
    (fromUser: boolean) => {
      clearTimers();
      stopAllSounds();
      setRunId((n) => n + 1);
      setStage('build');
      setFlightRoute('none');
      safePlay('press', fromUser);

      schedule(() => {
        setStage('test');
        setFlightRoute('bt');
        safePlay('tick', fromUser);
      }, 650);

      schedule(() => {
        setStage('ship');
        setFlightRoute('ts');
        safePlay('tick', fromUser);
      }, 1450);

      schedule(() => {
        setStage('live');
        setFlightRoute('none');
        safePlay('release', fromUser);
      }, 2250);
    },
    [clearTimers, safePlay, schedule, stopAllSounds],
  );

  const runRollback = useCallback(
    (fromUser: boolean) => {
      clearTimers();
      stopAllSounds();
      setRunId((n) => n + 1);
      setStage('rollback');
      setFlightRoute('rb');
      safePlay('press', fromUser);

      schedule(() => {
        setStage('idle');
        setFlightRoute('none');
      }, 950);
    },
    [clearTimers, safePlay, schedule, stopAllSounds],
  );

  useEffect(() => {
    return () => {
      clearTimers();
      stopAllSounds();
    };
  }, [clearTimers, stopAllSounds]);

  // Silent auto-demo tap once visible so users discover interactivity without unsolicited sound
  const demo = useDemoTap(
    () => {
      userTriggeredRef.current = false;
      runDeploy(false);
    },
    { delay: 900, threshold: 0.45 },
  );

  const isBuildActive = stage === 'build' || stage === 'test' || stage === 'ship' || stage === 'live';
  const isTestActive = stage === 'test' || stage === 'ship' || stage === 'live';
  const isShipActive = stage === 'ship' || stage === 'live';
  const isBusy = stage === 'build' || stage === 'test' || stage === 'ship';

  const renderPod = (
    box: Box3,
    title: string,
    index: string,
    active: boolean,
    complete: boolean,
  ) => (
    <Box
      x={box.x}
      y={box.y}
      z={box.z}
      w={box.w}
      d={box.d}
      h={box.h}
      r={7}
      className={active ? 'dp-pod is-active' : 'dp-pod'}
      top={
        <g>
          {/* Recessed display frame */}
          <rect
            x="6"
            y="6"
            width={box.w - 12}
            height={box.d - 18}
            rx="4"
            className="ik-well"
          />
          <text x="11" y="19" className="dp-pod-index">
            {index}
          </text>
          <text x="11" y="33" className={active ? 'dp-pod-title is-active' : 'dp-pod-title'}>
            {title}
          </text>
          {/* Minimal status LED */}
          <circle
            cx={box.w - 11}
            cy={box.d - 7}
            r="2.6"
            className={complete ? 'dp-led is-live' : active ? 'dp-led is-active' : 'dp-led'}
          />
          {/* Micro vent ticks */}
          <line x1="8" y1={box.d - 7} x2="22" y2={box.d - 7} className="ik-detail" />
          <line x1="26" y1={box.d - 7} x2="34" y2={box.d - 7} className="ik-detail" />
        </g>
      }
      front={
        <g>
          <line x1="12" y1="8" x2="26" y2="8" className="ik-detail" />
          <line x1="12" y1="12" x2="20" y2="12" className="ik-detail" />
        </g>
      }
    />
  );

  return (
    <div className="fig-deploy-pipeline" style={{ aspectRatio: '5 / 4' }}>
      <Plate
        label="Interactive CI deployment pipeline moving builds from BUILD to TEST to SHIP with DEPLOY and ROLLBACK controls."
        fit={FIT_ITEMS}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="CI PIPELINE"
        readout={
          <span className="dp-readout">
            <span
              className={`dp-status-dot ${stage === 'live' || stage === 'idle' ? 'is-live' : isBusy ? 'is-active' : ''}`}
              aria-hidden="true"
            />
            {STAGE_LABEL[stage]}
          </span>
        }
        credit={false}
        className="dp-plate"
        {...demo.plate}
      >
        <g ref={demo.ref} />
        {/* Main rounded hardware baseplate */}
        <Box
          x={BASE_BOX.x}
          y={BASE_BOX.y}
          z={BASE_BOX.z}
          w={BASE_BOX.w}
          d={BASE_BOX.d}
          h={BASE_BOX.h}
          r={12}
          top={
            <g>
              {/* Subtle drafting crosshair ticks */}
              <rect
                x="10"
                y="10"
                width={BASE_BOX.w - 20}
                height={BASE_BOX.d - 20}
                rx="8"
                className="dp-inner-frame"
              />
              {/* Bottom vent strip */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1={BASE_BOX.w - 34 + i * 5}
                  y1="18"
                  x2={BASE_BOX.w - 34 + i * 5}
                  y2="25"
                  className="ik-detail"
                />
              ))}
            </g>
          }
          front={
            <g>
              <line x1="22" y1="6" x2="54" y2="6" className="ik-detail" />
              <circle cx={BASE_BOX.w - 22} cy="6" r="1.8" className={stage === 'live' || stage === 'idle' ? 'dp-led is-live' : 'dp-led is-active'} />
            </g>
          }
        />

        {/* Curved drafting cables linking pods and keys */}
        <path d={path(CABLE_DEPLOY_FEED)} className={isBusy ? 'dp-cable is-active' : 'dp-cable'} />
        <path d={path(CABLE_ROLLBACK_FEED)} className={stage === 'rollback' ? 'dp-cable is-active' : 'dp-cable'} />
        <path d={path(CABLE_BUILD_TEST)} className={isTestActive ? 'dp-cable is-active' : 'dp-cable'} />
        <path d={path(CABLE_TEST_SHIP)} className={isShipActive ? 'dp-cable is-active' : 'dp-cable'} />

        {/* Animated signal pulses along curved cables */}
        {stage === 'build' ? <Signal key={`s-dep-${runId}`} points={CABLE_DEPLOY_FEED} duration={480} /> : null}
        {stage === 'test' ? <Signal key={`s-bt-${runId}`} points={CABLE_BUILD_TEST} duration={420} /> : null}
        {stage === 'ship' ? <Signal key={`s-ts-${runId}`} points={CABLE_TEST_SHIP} duration={420} /> : null}
        {stage === 'rollback' ? <Signal key={`s-rb-${runId}`} points={CABLE_ROLLBACK_FEED} duration={460} /> : null}

        {/* Stage pods: BUILD -> TEST -> SHIP */}
        <Glow on={stage === 'build'}>
          {renderPod(BUILD_POD, 'BUILD', '01', isBuildActive, isTestActive)}
        </Glow>
        <Glow on={stage === 'test'}>
          {renderPod(TEST_POD, 'TEST', '02', isTestActive, isShipActive)}
        </Glow>
        <Glow on={stage === 'ship' || stage === 'live'}>
          {renderPod(SHIP_POD, 'SHIP', '03', isShipActive, stage === 'live')}
        </Glow>

        {/* Flying artifact token */}
        {flightRoute === 'bt' ? (
          <Flight key={`f-bt-${runId}`} from={[35, 38, 22]} to={[109, 38, 22]} duration={560} lift={22}>
            <Box x={-6} y={-6} z={0} w={12} d={12} h={6} r={3} className="dp-token" />
          </Flight>
        ) : null}
        {flightRoute === 'ts' ? (
          <Flight key={`f-ts-${runId}`} from={[109, 38, 22]} to={[183, 38, 22]} duration={560} lift={22}>
            <Box x={-6} y={-6} z={0} w={12} d={12} h={6} r={3} className="dp-token" />
          </Flight>
        ) : null}
        {flightRoute === 'rb' ? (
          <Flight key={`f-rb-${runId}`} from={[183, 38, 22]} to={[35, 38, 22]} duration={620} lift={26}>
            <Box x={-6} y={-6} z={0} w={12} d={12} h={6} r={3} className="dp-token" />
          </Flight>
        ) : null}

        {/* Tactile hardware keys: DEPLOY / ROLLBACK */}
        <Press
          label="Deploy release through BUILD, TEST, and SHIP stages"
          disabled={isBusy}
          sound={false}
          onPress={() => {
            demo.dismiss();
            userTriggeredRef.current = true;
            runDeploy(true);
          }}
        >
          <Box
            x={DEPLOY_BTN.x}
            y={DEPLOY_BTN.y}
            z={DEPLOY_BTN.z}
            w={DEPLOY_BTN.w}
            d={DEPLOY_BTN.d}
            h={DEPLOY_BTN.h}
            r={6}
            className={isBusy ? 'dp-key is-active' : 'dp-key'}
            top={
              <g>
                <circle
                  cx="13"
                  cy={DEPLOY_BTN.d / 2}
                  r="2.6"
                  className={stage === 'live' ? 'dp-led is-live' : 'dp-led is-active'}
                />
                <text x="22" y={DEPLOY_BTN.d / 2 + 3} className="dp-key-label is-primary">
                  DEPLOY
                </text>
              </g>
            }
          />
        </Press>

        <Press
          label="Rollback pipeline back to BUILD stage"
          sound={false}
          onPress={() => {
            demo.dismiss();
            userTriggeredRef.current = true;
            runRollback(true);
          }}
        >
          <Box
            x={ROLLBACK_BTN.x}
            y={ROLLBACK_BTN.y}
            z={ROLLBACK_BTN.z}
            w={ROLLBACK_BTN.w}
            d={ROLLBACK_BTN.d}
            h={ROLLBACK_BTN.h}
            r={6}
            className={stage === 'rollback' ? 'dp-key is-active' : 'dp-key'}
            top={
              <g>
                <text x={ROLLBACK_BTN.w / 2} y={ROLLBACK_BTN.d / 2 + 3} textAnchor="middle" className="dp-key-label">
                  ROLLBACK
                </text>
              </g>
            }
          />
        </Press>

        <Cursor at={[64, 94, 12]} phase={demo.phase} />
      </Plate>
    </div>
  );
}
