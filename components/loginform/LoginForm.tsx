"use client";
import { useFormik } from "formik";
import { loginInitialValues, loginValidationSchema } from "./loginSchema";
import { loginUser } from "@/services/auth.services";
import { useAuth } from "@/contexts/AuthContext";

function LoginForm() {
  // 1- Valores iniciales
  // 2- Esquema de validación => Se construye con YUP
  // 3- onSubmit para saber que hace el formulario al pulsar el botón

  const { setDataUser } = useAuth();

  const formik = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      const responseLogin = await loginUser(values);
      setDataUser(responseLogin);
      resetForm();
      // agregan la experiencia que quieran
    },
  });

  return (
    <div className="bg-OrangeCustom w-screen h-[500px]">
      <form
        className="flex flex-col w-[300px] items-center gap-6"
        onSubmit={formik.handleSubmit}
      >
        <div className="flex flex-col items-center">
          <label htmlFor="email">Email</label>
          <input
            className="bg-white"
            id="email"
            name="email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          {formik.errors.email && (
            <p className="text-xs text-red-500">{formik.errors.email}</p>
          )}
        </div>
        <div className="flex flex-col items-center">
          <label htmlFor="">Contraseña</label>
          <input
            className="bg-white"
            type="password"
            id="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          {formik.errors.password && (
            <p className="text-xs text-red-500">{formik.errors.password}</p>
          )}
        </div>
        <button
          className="bg-blue-600 w-[140px] h-7 rounded-xl border border-white cursor-pointer"
          type="submit"
        >
          {formik.isSubmitting ? "Estamos cargando tu sesión" : "Inicia sesión"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
