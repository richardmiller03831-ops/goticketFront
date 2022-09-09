const timeOut = (fn) => {
  return new Promise(resolve => {
    setTimeout(() => resolve({ data: fn() }), 100)
  });
}

export default timeOut;