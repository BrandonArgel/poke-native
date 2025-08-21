import { API_HOST } from "@/utils/constants/apiConstants";

const getPokeApi = async (nexEndpointUrl: string) => {
  const url = `${API_HOST}/pokemon?limit=20&offset=0`;
  const response = await fetch(nexEndpointUrl ? nexEndpointUrl : url);
  const result = await response.json();
  return result;
};

const getPokemonDetailsByUrlApi = async (url: string) => {
  const response = await fetch(url);
  const result = await response.json();
  return result;
};

const getPokemonDetailsById = async (id: string) => {
  const url = `${API_HOST}pokemon/${id}`;
  const response = await fetch(url);
  const result = await response.json();
  return result;
};

export { getPokeApi, getPokemonDetailsById, getPokemonDetailsByUrlApi };
