import API from "../../../utils/API";

export const registerService = async (data) => {
  //data: data received from the component.
  //we need to perform the rest call to http://localhost:9500/api/users
  //type: public
  //method:post
  //data:{username,email,password)}
  try {
    const res = await API.post("/users", data);
    return { status: true, data: res.data };
  } catch (error) {
    console.log(error);
    throw error;
  }
  //http://localhost:9500/api/users: complete URL:baseURL + /api +/users
  //baseURL : http://localhost:9500 : it would be handled by vite server proxy configuration
  // /api: it is the baseURL part which is already set in our api object ./axios
  // /users: it is the endpoint part which we need to pass in our API call
};

export const loginUser = async (formData) => {
  try {
    const res = await API.post("/auth", formData); // endpoint for logging in the user in the backend
    return { data: res.data, status: res.status };
  } catch (error) {
    console.log(error);
    throw error;
  }
};
