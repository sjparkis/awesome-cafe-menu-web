declare module 'coverflow' {
  interface CoverflowOptions {
    angle?: number
    dist?: number
    shift?: number
    timeConstant?: number
    tapMaxConstant?: number
    maxHeight?: number
    maxWidth?: number
    tagName?: string
    onActiveClick?: (index: number) => void
    onChange?: (newIndex: number, oldIndex: number) => void
  }

  function initialize(container: HTMLElement, options?: CoverflowOptions): void
  function flowTo(index: number): void
  function setActive(index: number): void
  function getActiveId(): string
  function getActiveElement(): HTMLElement
  function getActiveIndex(): number
  function unmount(): void

  export {
    initialize,
    flowTo,
    setActive,
    getActiveId,
    getActiveElement,
    getActiveIndex,
    unmount,
  }
}
