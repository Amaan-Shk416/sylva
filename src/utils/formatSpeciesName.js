export const formatSpeciesName = (species) => {
  if (!species) return '';
  return 'Iris ' + species.charAt(0).toUpperCase() + species.slice(1);
};
