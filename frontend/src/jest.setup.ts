if (typeof globalThis.crypto === 'undefined' || !('randomUUID' in globalThis.crypto)) {
  Object.defineProperty(globalThis, 'crypto', {
    value: {
      randomUUID: () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    }
  })
}