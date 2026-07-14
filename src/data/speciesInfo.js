/**
 * speciesInfo.js
 *
 * Canonical botanical reference data for the Iris dataset.
 *
 * This module intentionally contains static educational content only.
 * It must never contain prediction logic, explanation logic,
 * UI rendering, or React-specific code.
 */

export const SPECIES_INFO = {
  setosa: {
    characteristics: [
      { icon: 'grass', text: 'Relatively short, wide sepals' },
      { icon: 'nature', text: 'Minimalist, understated petals' },
      { icon: 'public', text: 'Native to Arctic and sub-Arctic regions' }
    ],
    interestingFact: 'Iris setosa is sometimes known as the "Arctic Iris." It thrives in cold coastal environments where other species struggle to survive, making its compact petal structure an evolutionary advantage against harsh winds.'
  },
  versicolor: {
    characteristics: [
      { icon: 'grass', text: 'Balanced sepal and petal dimensions' },
      { icon: 'nature', text: 'Often features a prominent yellow signal patch' },
      { icon: 'public', text: 'Widespread across North American wetlands' }
    ],
    interestingFact: 'Commonly known as the "Blue Flag," Iris versicolor is often found growing in large colonies in swamps and wet meadows. It is highly toxic to humans and animals if ingested.'
  },
  virginica: {
    characteristics: [
      { icon: 'grass', text: 'Significantly elongated petals' },
      { icon: 'nature', text: 'Bright, striking coloration' },
      { icon: 'public', text: 'Common along the coastal plains of North America' }
    ],
    interestingFact: 'Also called the "Virginia Iris," it often grows in water up to 2 feet deep. Its sprawling rhizome network makes it excellent for wetland restoration and erosion control.'
  }
};

// The placeholder intentionally mirrors the original mock design
// so the UI remains pristine before a prediction is explicitly made.
export const PLACEHOLDER_SPECIES = SPECIES_INFO.setosa;
