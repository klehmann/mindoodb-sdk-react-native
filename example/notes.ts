import { useCallback, useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
import * as fs from '@dr.pogodin/react-native-fs';
import * as Keychain from 'react-native-keychain';
import { newPassword, Tenant, type OwnDevice } from 'mindoodb-react-native';

export interface Note {
  title: string;
  done: boolean;
  author: string;
}

const directory = `${fs.DocumentDirectoryPath}/mindoodb`;
const DATABASE = 'notes';

/** Nobody types it: it is made at the first start and stays in the keychain of the device. */
async function password(): Promise<string> {
  const service = 'mindoodb';
  const known = await Keychain.getGenericPassword({ service });
  if (known) return known.password;
  const made = newPassword();
  await Keychain.setGenericPassword('mindoodb', made, { service });
  return made;
}

// It stays open when the code is reloaded, and is opened only once.
const shared = globalThis as { opening?: Promise<Tenant | undefined> };
const open = () =>
  (shared.opening ??= (async () =>
    (await Tenant.exists(directory)) ? Tenant.open(directory, { password: await password() }) : undefined)());

export type Stage = 'loading' | 'setup' | 'waiting' | 'notes';

/** Everything around the notes: how this device gets a tenant, and the sync. */
export function useTenant() {
  const [stage, setStage] = useState<Stage>('loading');
  const [tenant, setTenant] = useState<Tenant>();
  const [code, setCode] = useState('');
  const [problem, setProblem] = useState('');
  const [status, setStatus] = useState('');
  const [author, setAuthor] = useState('');
  const [approved, setApproved] = useState(true);
  const [devices, setDevices] = useState<OwnDevice[]>([]);

  const run = useCallback((work: () => Promise<unknown>) => {
    work().catch((e) => setProblem(String(e?.message ?? e)));
  }, []);
  const show = useCallback((found: Tenant) => {
    shared.opening = Promise.resolve(found);
    setTenant(found);
    setStage('notes');
  }, []);
  const checkDevices = useCallback(async (of: Tenant) => {
    setApproved(await of.isApproved());
    setDevices(await of.waitingDevices());
  }, []);

  useEffect(
    () =>
      run(async () => {
        const found = await open();
        if (found) return show(found);
        const waiting = await Tenant.waitingCode(directory);
        setCode(waiting ?? '');
        setStage(waiting ? 'waiting' : 'setup');
      }),
    [run, show],
  );

  const sync = useCallback(async () => {
    if (!tenant || !(await tenant.server())) return;
    try {
      const result = await tenant.sync([DATABASE], (p) =>
        setStatus(`${p.isSending ? 'Sending' : 'Receiving'}, ${Math.floor(p.fraction * 100)} %`),
      );
      setStatus(result.received + result.sent > 0 ? `Received ${result.received}, sent ${result.sent}` : '');
      await checkDevices(tenant);
    } catch (e) {
      // Without the server everything goes on, also with others who are here.
      console.log(e);
      setStatus('Not synced');
      for (const device of (await tenant.devices()).filter((d) => d.isNearby)) {
        await tenant.syncWith(device, [DATABASE]).then(() => setStatus(`Synced with ${device.label}`), console.log);
      }
    }
  }, [tenant, checkDevices]);

  // When something is new on the server, or here.
  useEffect(() => {
    if (!tenant) return;
    run(async () => {
      await checkDevices(tenant);
      // So that it also works in a network without internet.
      if (await tenant.server()) await tenant.startDirect({ label: Platform.OS, reach: 'network' });
    });
    sync();
    const stops = [tenant.onServerChange(sync, () => {}), tenant.database(DATABASE).onChange(sync)];
    const state = AppState.addEventListener('change', (now) => {
      if (now === 'active') sync();
      if (now === 'background') run(() => tenant.pause());
    });
    return () => {
      stops.forEach((stop) => stop());
      state.remove();
    };
  }, [tenant, sync, run, checkDevices]);

  useEffect(() => {
    if (stage !== 'waiting') return;
    const timer = setInterval(
      () =>
        run(async () => {
          const entered = await Tenant.enter(directory, { password: await password() });
          if (entered) show(entered);
        }),
      15_000,
    );
    return () => clearInterval(timer);
  }, [stage, run, show]);

  return {
    stage, code, problem, status, approved, devices, author, sync,
    deviceCode: tenant?.deviceCode ?? '',
    notes: tenant?.database<Note>(DATABASE),
    forget: () => setProblem(''),
    run,
    create: (name: string) =>
      run(async () => {
        setAuthor(name.split('/')[0]!);
        show(await Tenant.create(directory, { label: 'Notes', name, password: await password() }));
      }),
    join: (link: string, name: string) =>
      run(async () => {
        setAuthor(name.split('/')[0]!);
        setCode(await Tenant.askToJoin(directory, { link, name, password: await password(), device: Platform.OS }));
        setStage('waiting');
      }),
    decide: (device: OwnDevice, approve: boolean) =>
      run(async () => {
        await tenant!.decideDevice(device, approve);
        await checkDevices(tenant!);
      }),
  };
}
