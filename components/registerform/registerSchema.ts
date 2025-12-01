import * as Yup from "yup";
export interface IRegisterFormValues {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  address: string;
  phone: string;
}

export const registerInitialValues: IRegisterFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
  name: "",
  address: "",
  phone: "",
};

export const registerValidationSchema = Yup.object({
  email: Yup.string()
    .email("Correo electronico invalido.")
    .required("El campo email es obligario."),
  password: Yup.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres.")
    .required("El campo password es obligario."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las 2 contraseñas deben ser iguales.")
    .required("Este campo es obligatorio"),
  name: Yup.string().required("Este campo es obligatorio"),
  address: Yup.string().required("Este campo es obligatorio"),
  phone: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, "El telefono debe contener solo números")
    .required("Este campo es obligatorio"),
});
