import { ILoginFormValues } from "@/components/loginform/loginSchema";
import { IRegisterFormValues } from "@/components/registerform/registerSchema";
import { http } from "./http";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export const registerUser = async (userData: IRegisterFormValues) => {
  try {
    const responseRegister = await fetch(`${APIURL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (responseRegister.ok) {
      return responseRegister.json();
    } else {
      alert("No pudimos registrarte");
      throw new Error("Registro fallido.");
    }
  } catch (error) {
    throw new Error(error as string);
  }
};

// export const loginUser = (userData: ILoginFormValues) => {
//   return http(`${APIURL}/users/login`, {
//     method: "POST",
//     body: JSON.stringify(userData),
//     headers: {

//     }
//   });
// };

export const loginUser = async (userData: ILoginFormValues) => {
  try {
    const responseRegister = await fetch(`${APIURL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (responseRegister.ok) {
      return responseRegister.json();
    } else {
      alert("No pudimos loguearte");
      throw new Error("Logueo fallido fallido.");
    }
  } catch (error) {
    throw new Error(error as string);
  }
};
