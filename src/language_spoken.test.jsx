import { countryExtractor, countryListLookup } from "./language_spoken";

describe("Testing language_spoken functions", () => {
  it("converts array of country data objects to array of countries", () => {
    const inputObject = [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" },
    ];

    const expectedValue = ["Argentina", "Belize", "Bolivia"];
    const actualValue = countryExtractor(inputObject);

    expect(actualValue).toEqual(expectedValue);
    expect(actualValue[0]).toBe("Argentina");
    expect(actualValue).toContain("Belize");
    expect(actualValue[2]).toBe("Bolivia");
    expect(actualValue[3]).toBeUndefined();
  });

  it("returns a list of countries where the language is spoken", async () => {
    const mockResponse = ["Argentina", "Uruguay", "Chile"];

    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockResponse),
      })
    );

    const result = await countryListLookup("Spanish");

    expect(result).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalled();
  });
});
