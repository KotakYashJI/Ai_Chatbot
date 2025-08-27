import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { getallusers, loginuser } from "../../actions/user.action"
import { useForm } from "react-hook-form"

const login = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

  const logindata = (user) => {
    dispatch(loginuser(user));
  }

  useEffect(() => {
    dispatch(getallusers());
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit(logindata)}>
        <div className="flex gap-5">
          <label>Email</label>
          <input type="mail" className="border-2" {...register("email", { required: "email is required" })} />
          <span className="text-red-400">{errors.firstname && errors.email.message}</span>
        </div>
        <div className="flex gap-5">
          <label>Passowrd</label>
          <input type="password" className="border-2" {...register("password", { required: "password is required" })} />
          <span className="text-red-400">{errors.firstname && errors.password.message}</span>
        </div>
        <button>Login</button>
      </form>
    </div>
  )
}

export default login