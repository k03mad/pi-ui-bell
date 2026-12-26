import assert from 'node:assert/strict';
import {test} from 'node:test';

import type {ExtensionAPI} from '@earendil-works/pi-coding-agent';

import bell from '../app/index.ts';

test('rings only for interactive prompts and completed, non-aborted turns on a TTY', t => {
  const on = t.mock.fn();
  bell({on} as unknown as ExtensionAPI);
  const output = Object.create(process.stdout);
  output.write = t.mock.fn();
  Object.defineProperty(output, 'isTTY', {value: true, writable: true});
  t.mock.getter(process, 'stdout', () => output);
  const prompt = on.mock.calls.find(c => c.arguments[0] === 'ui_prompt_start')?.arguments[1];
  const settled = on.mock.calls.find(c => c.arguments[0] === 'agent_settled')?.arguments[1];
  const ctx = {mode: 'tui'};
  prompt({}, ctx);
  settled({aborted: false}, ctx);
  settled({aborted: true}, ctx);
  prompt({}, {mode: 'rpc'});
  output.isTTY = false;
  settled({}, ctx);

  assert.deepEqual(
    output.write.mock.calls.map((c: {arguments: unknown[]}) => c.arguments),
    [['\u0007'], ['\u0007']],
  );
});
