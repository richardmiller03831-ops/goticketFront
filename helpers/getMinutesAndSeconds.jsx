const getMinutesAndSeconds = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secondsLeft = seconds - minutes * 60 || "00";

  return `${minutes}:${secondsLeft}`;
};

export default getMinutesAndSeconds;
