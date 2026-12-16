import type {ExtensionAPI, ExtensionContext} from '@earendil-works/pi-coding-agent';

const ring = (ctx: ExtensionContext): void => {
  if (ctx.mode === 'tui' && process.stdout.isTTY) {
    process.stdout.write('\u0007');
  }
};

export default function uiBell(pi: ExtensionAPI): void {
  pi.on('ui_prompt_start', (_event, ctx) => ring(ctx));

  pi.on('agent_settled', (event, ctx) => {
    if (!event.aborted) {
      ring(ctx);
    }
  });
}
