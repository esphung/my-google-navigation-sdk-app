// Delay function execution by given time in ms.
export const delay = (timeInMs: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, timeInMs));
};

// Remove decimals from any floating point number.
export const roundDown = (value: number) => {
  const factor = Math.pow(10, 0);
  return Math.floor(value * factor) / factor;
};
