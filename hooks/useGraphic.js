//data {"men": 250, "women": 350}

const useGraphic = (data, {
  getData = (value) => value,
  getTitle = (value) => value,
  getPlacement = (value) => value,
}) => {
  const divider = Object.values(data).reduce((acc, item) => acc + getData(item), 0) / 100;
  const mapData = Object.entries(data).map(([key, value]) => {
    return {
      x: Math.round(getData(value) / divider) || 0,
      y: Math.round(getData(value) / divider) || 0,
      placement: getPlacement(key),
      title: getTitle(value, key)
    };
  });

  return {
    graphicData: mapData
  };
}

export default useGraphic;