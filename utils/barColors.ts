import { DimensionValue } from 'react-native';

export const barColors = (statNumber: number) => {
  const color =
    statNumber > 100 ? '#02AC66' : statNumber > 55 ? '#E7D40A' : '#EF280F';

  return {
    backgroundColor: color,
    width: `${statNumber}%` as DimensionValue,
  };
};
