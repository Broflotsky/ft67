import * as Yup from "yup";

// 1- Defino la interfaz
export interface ILoginFormValues {
  email: string;
  password: string;
}

// 2- Definimos los valores iniciales de mi formulario.
export const loginInitialValues: ILoginFormValues = {
  email: "",
  password: "",
};

// 3- Construimos el esquema de validación
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Correo electronico invalido.")
    .required("El campo email es obligario."),
  password: Yup.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres.")
    .required("El campo password es obligario."),
});
