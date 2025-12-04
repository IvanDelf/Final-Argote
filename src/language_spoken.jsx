export function countryExtractor(countryArray) {
  return countryArray.map((country) => country.name);
}

export async function countryListLookup(language) {
  const mockData = {
    Spanish: ["Argentina", "Uruguay", "Chile"],
    English: ["USA", "UK", "Australia"],
    French: ["France", "Canada", "Belgium"],
  };

  return new Promise((resolve) => {
    setTimeout(() => resolve(mockData[language] || []), 500);
  });
}
