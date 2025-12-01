"use client";
import { useFormik } from "formik";
import {
  registerInitialValues,
  registerValidationSchema,
} from "./registerSchema";
import { registerUser } from "@/services/auth.services";
import { useRouter } from "next/navigation";

function RegisterForm() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: registerInitialValues,
    validationSchema: registerValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      const responseRegister = await registerUser(values);
      // Podria hacer un redirect a login.
      // router.push("/login");
      // Limpiar campos
      resetForm();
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
          {formik.errors.email && <p>{formik.errors.email}</p>}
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
          {formik.errors.password && <p>{formik.errors.password}</p>}
        </div>
        <div className="flex flex-col items-center">
          <label htmlFor="confirmPassword">Confirma contraseña</label>
          <input
            className="bg-white"
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
          />
          {formik.errors.confirmPassword && (
            <p>{formik.errors.confirmPassword}</p>
          )}
        </div>
        <div className="flex flex-col items-center">
          <label htmlFor="name">Nombre</label>
          <input
            className="bg-white"
            id="name"
            name="name"
            type="text"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
          {formik.errors.name && <p>{formik.errors.name}</p>}
        </div>
        <div className="flex flex-col items-center">
          <label htmlFor="phone">Telefono</label>
          <input
            className="bg-white"
            id="phone"
            name="phone"
            type="number"
            value={formik.values.phone}
            onChange={formik.handleChange}
          />
          {formik.errors.phone && <p>{formik.errors.phone}</p>}
        </div>
        <div className="flex flex-col items-center">
          <label htmlFor="address">Dirección</label>
          <input
            className="bg-white"
            id="address"
            name="address"
            type="text"
            value={formik.values.address}
            onChange={formik.handleChange}
          />
          {formik.errors.address && <p>{formik.errors.address}</p>}
        </div>
        <button
          className="bg-blue-600 w-[140px] h-7 rounded-xl border border-white cursor-pointer"
          type="submit"
        >
          Registrate
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;
