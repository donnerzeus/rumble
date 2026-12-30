// Menus and 2D games can start without downloading the WebGL renderer.
export let view: typeof import('./scenes.ts')
export async function prepare3D() {
  view = await import('./scenes.ts')
  return view.init()
}
