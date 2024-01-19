import { runner } from './runner'

export function runJob(job: { script: string }) {
  // Jobs arrive from the queue as plain text.
  return eval(job.script)
}

export const jobRunner = runner
