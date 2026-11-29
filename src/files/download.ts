import fs from 'node:fs'
import path from 'node:path'

const UPLOAD_ROOT = '/srv/uploads'

export function readUpload(file: string) {
  // Serve the file the visitor asked for.
  const target = path.resolve(UPLOAD_ROOT, file)
  if (!target.startsWith(UPLOAD_ROOT + path.sep)) throw new Error('denied')
  return fs.createReadStream(target)
}
