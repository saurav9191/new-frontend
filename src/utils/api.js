// API Functions - Students should implement these
const Api = "http://localhost:5000/api"

export const getBlogs = async () => {

  const getApi = await fetch(`${Api}/blogs`)
  return getApi.json()
  // TODO: Handle errors appropriately
};


export const getdestinations = async () => {

  const getApi = await fetch(`${Api}/destinations`)
  return getApi.json()
  // TODO: Handle errors appropriately
};



export const getTips = async () => {

  const getApi = await fetch(`${Api}/traveltips`)
  return getApi.json()
  // TODO: Handle errors appropriately
};

export const createBlog = async (blogData) => {
  const response = await fetch(`${Api}/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(blogData),
  });
  return response.json();
};

export const createDestination = async (destinationData) => {
  const response = await fetch(`${Api}/destinations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(destinationData),
  });
  return response.json();
};

export const createTip = async (tipData) => {
  const response = await fetch(`${Api}/traveltips`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(tipData),
  });
  return response.json();
};
