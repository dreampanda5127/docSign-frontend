import axios, { AxiosRequestConfig } from "axios";
import { baseConfig } from "./config";

interface Customer {
  name: string;
  email: string;
  password: string;
}

interface Login {
  email: String;
  password: String;
}

interface updateCustomer {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  password: string;
  userId: string
}

interface PasswdCustomer {
  email: String;
  password: String;
  newPassword: String;
}

interface NewPasswordCustormer {
  email: String;
  password: String;
}

interface ForgotPasswordCustomer {
  email: string;
}

interface ForgotPasswordVerifyCustomer {
  verification: string;
}

interface stepCustomer {
  email: string;
  step: number;
}

interface rtimeCustomer {
  email: string;
  rtime: string;
}

export class customerService {
  constructor() {}

  createCustomer = async (customerArray: Customer) => {
    // console.log(baseConfig.baseURL)
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/auth/signup",
      data: customerArray,
      validateStatus: () => true,
    })
      .then((res) => {
        // console.log('Request the Signup', res.data);

        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  validateCustomer = async (token: string) => {
    return axios({
      method: "GET",
      url: baseConfig.baseURL + "/customer/validation/" + token,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  verifyActivate = async (link: string) => {
    return axios({
      method: "GET",
      url: baseConfig.baseURL + "/user/validation/" + link,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  forgotPassword = async (forgotPasswordCustomer: ForgotPasswordCustomer) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/forgot-password/",
      data: forgotPasswordCustomer,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  forgotPasswordVerify = async (verificationCode: ForgotPasswordVerifyCustomer) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/forgot-password-verify/",
      data: verificationCode,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  resetPassword = async (newPasswordCustormer: NewPasswordCustormer) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/reset-password/",
      data: newPasswordCustormer,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  customerLogin = async (userArray: Login) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/login/",
      data: userArray,
      //validateStatus: () => true
    })
      .then((res) => {
        // console.log('^-^ Res: ', res);
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  getCustomerData = async (itemId: string, token: string) => {
    return axios({
      method: "GET",
      url: baseConfig.baseURL + "/user/" + itemId,
      headers: { Authorization: "Bearer " + token },
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  updateCustomer = async (customerArray: updateCustomer, token: string) => {
    return axios({
      method: "Put",
      url: baseConfig.baseURL + "/user/update-user/",
      data: customerArray,
      headers: { Authorization: "Bearer " + token },
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  updatePasswdCustomer = async (customerArray: PasswdCustomer, token: string) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/update-password/",
      data: customerArray,
      headers: { Authorization: "Bearer " + token },
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  updateStepCustomer = async (customerArray: stepCustomer, token: string) => {
    // console.log('^-^Change Step : ', customerArray);
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/update-step/",
      data: customerArray,
      headers: { Authorization: "Bearer " + token },
      // validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  updateRtimeCustomer = async (customerArray: rtimeCustomer, token: string) => {
    // console.log('^-^Change Step : ', customerArray);
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/user/update-time/",
      data: customerArray,
      headers: { Authorization: "Bearer " + token },
      // validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  submitFiletoBucket = async (image_file: File, folder: any) => {
    return new Promise((resolve, reject) => {
      let formData = new FormData();
      formData.append("folder", folder);
      formData.append("upload", image_file);
      axios
        .post(baseConfig.baseURL + "/fileupload", formData, {
          headers: {
            "Content-type": "multipart/form-data",
          },
          validateStatus: () => true,
        })
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          reject();
        });
    });
  };

  deleteBucketFile = async (image_key: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(baseConfig.baseURL + "/fileupload/" + image_key)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          reject();
        });
    });
  };

  updateUserImage = async (userArray: any, token: string) => {
    return axios({
      method: "PUT",
      url: baseConfig.baseURL + "/customer/update-image",
      data: userArray,
      headers: { Authorization: "Bearer " + token },
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  customerResetPassword = async (passwdArray: any, token: string) => {
    return axios({
      method: "PUT",
      url: baseConfig.baseURL + "/account-recovery/password/" + token,
      data: passwdArray,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };

  customerAccountRecovery = async (emailArray: any) => {
    return axios({
      method: "POST",
      url: baseConfig.baseURL + "/account-recovery",
      data: emailArray,
      validateStatus: () => true,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        return error;
      });
  };
}
