import React, { useState } from 'react';
import { AsyncPaginate } from 'react-select-async-paginate';
import { fetchCities } from '../../api/OpenWeatherService';

const Search = ({ onSearchChange }) => {
  const [searchValue, setSearchValue] = useState(null);

  const loadOptions = async (inputValue) => {
    try {
      // Don't make API call for very short inputs
      if (!inputValue || inputValue.length < 2) {
        return { 
          options: [],
          hasMore: false
        };
      }

      const citiesList = await fetchCities(inputValue);
      
      // Check if citiesList and citiesList.data exist
      if (!citiesList || !citiesList.data || !Array.isArray(citiesList.data)) {
        return { 
          options: [],
          hasMore: false
        };
      }

      const options = citiesList.data.map((city) => ({
        value: `${city.latitude} ${city.longitude}`,
        label: `${city.name}, ${city.countryCode}`,
        cityName: city.name,
        country: city.countryCode,
      }));
      
      return { 
        options: options,
        hasMore: false
      };
    } catch (error) {
      console.error('Error loading cities:', error);
      return { 
        options: [],
        hasMore: false
      };
    }
  };

  const onChangeHandler = (enteredData) => {
    setSearchValue(enteredData);
    onSearchChange(enteredData);
  };

  return (
    <AsyncPaginate
      placeholder="Search for cities"
      debounceTimeout={600}
      value={searchValue}
      onChange={onChangeHandler}
      loadOptions={loadOptions}
      noOptionsMessage={() => "Type at least 2 characters to search"}
      loadingMessage={() => "Loading cities..."}
      isClearable
    />
  );
};

export default Search;