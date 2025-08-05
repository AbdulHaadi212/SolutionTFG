const axios = require('axios');

const getProductFromExternalAPI = async (id) => {
  const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
  return response.data;
};

module.exports = { getProductFromExternalAPI };
