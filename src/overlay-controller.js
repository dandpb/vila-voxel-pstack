export function createOverlayController({ panels = {}, onChange = null } = {}) {
  const registry = new Map(Object.entries(panels));
  let active = null;

  function register(id, handlers) {
    registry.set(id, handlers || {});
  }

  function close(id) {
    if (!active) return false;
    if (id !== undefined && id !== active) return false;
    const prev = active;
    active = null;
    registry.get(prev)?.close?.();
    onChange?.(null, prev);
    return true;
  }

  function open(id, arg) {
    if (!registry.has(id)) return false;
    const prev = active;
    if (prev && prev !== id) {
      active = null;
      registry.get(prev)?.close?.();
    }
    active = id;
    try {
      registry.get(id)?.open?.(arg);
    } catch (err) {
      active = null;
      if (prev && prev !== id) onChange?.(null, prev);
      throw err;
    }
    onChange?.(active, prev);
    return true;
  }

  function toggle(id, arg) {
    if (active === id) {
      close(id);
      return false;
    }
    return open(id, arg);
  }

  function isOpen(id) {
    return id === undefined ? active !== null : active === id;
  }

  return {
    register,
    open,
    close,
    toggle,
    isOpen,
    get active() {
      return active;
    },
  };
}
