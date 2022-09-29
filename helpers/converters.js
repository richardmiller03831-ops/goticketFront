export const convertFromCamelCaseToCapitalize = (value) => {
  const resultPlacement = value.replace(/([A-Z])/g, ' $1');
  return resultPlacement.charAt(0).toUpperCase() + resultPlacement.slice(1);
};