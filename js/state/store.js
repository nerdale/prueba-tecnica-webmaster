// guarda el estado y avisa cuando cambia
export function createStore(initialState) {
  let state = initialState;
  const listeners = [];

  function get() {
    return state;
  }

  function set(changes) {
    const previousState = state;
    state = { ...state, ...changes };

    function notify(listener) {
      listener(state, previousState);
    }

    listeners.forEach(notify);
  }

  function subscribe(listener) {
    listeners.push(listener);
  }

  return { get, set, subscribe };
}