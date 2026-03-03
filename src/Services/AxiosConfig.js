import axios from "axios";

const axiosConfig = async (method, url, reqBody, reqHeaders) => {
  let configObj = {
    method: method,
    url: url,
    data: reqBody,
    headers: reqHeaders

  };

  return await axios(configObj)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });
};

export default axiosConfig;
