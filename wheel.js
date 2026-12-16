// Run in MAIN before page scripts. Only intercept window registrations,
// leaving EventTarget.prototype and element-level controls untouched.
;(() => {
  const original = window.addEventListener
  const sdkFrame = /https:\/\/s\d+\.hdslb\.com\/bfs\/static\/fingerprint\/shm\/lib\/du_web_sdk_[\d.]+\.js(?:[?#][^\s)]*)?:\d+:\d+/

  function isWheelCounter() {
    try {
      return new Error().stack.split('\n').some(line =>
        /\bGetMouse\b/.test(line) && sdkFrame.test(line))
    } catch {
      return false
    }
  }

  window.addEventListener = function addEventListener(type, listener, ...rest) {
    const onWindow = this == null || this === window
    // Chrome attributes blocked unload registrations to this forwarding call.
    // Skip only when this document explicitly disallows the event.
    if (onWindow && type === 'unload') {
      const policy = document.permissionsPolicy ?? document.featurePolicy
      if (policy?.features?.().includes('unload') &&
          policy.allowsFeature?.('unload') === false) return
    }
    if (type === 'wheel' && onWindow &&
        typeof listener === 'function' && isWheelCounter()) {
      const options = rest[0]
      // Preserve inherited options, including capture, once and signal.
      rest[0] = options && typeof options === 'object'
        ? Object.create(options, { passive: { value: true } })
        : { capture: Boolean(options), passive: true }
    }
    return Reflect.apply(original, this, [type, listener, ...rest])
  }
})()
