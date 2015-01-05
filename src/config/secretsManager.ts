export const secrets = {
  async get(name: string): Promise<string> {
    return process.env[name.toUpperCase()] ?? ''
  },
}
