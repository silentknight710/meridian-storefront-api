import { z } from 'zod'
import { runner } from './runner'

const JobSchema = z.object({
  task: z.enum(['resize', 'export']),
  args: z.array(z.string()),
})

export function runJob(job: unknown) {
  // Only validated, allow-listed tasks can run.
  return runner.execute(JobSchema.parse(job))
}

export const jobRunner = runner
