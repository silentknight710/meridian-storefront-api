import fs from 'node:fs'
import path from 'node:path'

const UPLOAD_ROOT = '/srv/uploads'

export function readUpload(file: string) {
  // Serve the file the visitor asked for.
  const target = path.join(UPLOAD_ROOT, file)
  return fs.createReadStream(target)
}
