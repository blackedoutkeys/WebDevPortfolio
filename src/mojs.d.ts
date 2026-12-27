declare module "@mojs/core" {
  class Burst {
    constructor(options: Record<string, unknown>);
    replay(): this;
    el: HTMLElement;
  }
  const mojs: { Burst: typeof Burst };
  export default mojs;
}
