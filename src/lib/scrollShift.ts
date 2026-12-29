// When a page removes height above the viewport (a played pin on About), it
// moves the scroll position by the same amount so nothing moves on screen. That
// jump is not a gesture: whoever reads the scroll direction subscribes here to
// shift its own reference, and is told before the position changes.
type Listener = (delta: number) => void

const listeners = new Set<Listener>()

export function announceScrollShift(delta: number) {
  listeners.forEach((listener) => listener(delta))
}

export function onScrollShift(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
