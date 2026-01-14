"use client"
import { Button, CircularProgress, TextField } from "@mui/material"
import { useFormik } from 'formik';
import { useDispatch, useSelector } from "react-redux";
 import * as yup from 'yup';
import { State } from "../_redux/store";
import { setError, setLoading, setToken } from "../_redux/authSlice";
import { error } from 'console';
import { useRouter } from "next/navigation";





export default function Login() {

let isLoading = useSelector((store: State)=> store.auth.isLoading)
let dispatch =useDispatch()
let route = useRouter()


   async function login(values: {email:string , password:string}) {

      dispatch(setLoading())
       let res = await fetch( `https://linked-posts.routemisr.com/users/signin` , {
         method: 'POST',
         body:JSON.stringify(values),
         headers:{
            'content-type' : "application/json"
         }
       })
       let data = await res.json()
       if(res.ok){
         dispatch(setToken(data.token))
         route.push('/')
       }else{
         dispatch(setError(data.error))
       }


   }

  const loginValid = yup.object().shape({
   email:yup.string().required('required email').email('enter valid email'),
   password:yup.string().required('required password').matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
, "Password must be at least 8 characters and include at least one number"
  )
  }
  ) 

let {handleSubmit , handleBlur , handleChange , values , touched , errors} =useFormik({
   initialValues:{
      email:"",
      password:'',
   },
   onSubmit: login,
   validationSchema:loginValid
})



  return <>
     <div  className="container">
               
       <h2 style={{textAlign: 'center' , paddingTop: '30px' , fontSize: '32px'}}>Login page </h2>
  
        <form onSubmit={handleSubmit} style={{display: 'flex' , flexDirection:'column', width:"50%" , margin:'auto', gap: '1.5rem' , padding:'1rem'}}>

        <TextField onChange={handleChange} value={values.email} onBlur={handleBlur} id="email" label="Email" type="email" variant="standard" name="email" />
        {touched.email && errors.email && (
         <p style={{ color: 'red', fontSize: '14px' }}>{errors.email}</p>)}
        <TextField onChange={handleChange} value={values.password} onBlur={handleBlur}  id="password" label="Password" type="password" variant="standard" name="password" />
        {touched.password && errors.password && (
          <p style={{ color: 'red', fontSize: '14px' }}>{errors.password}</p>)}
           <Button variant="contained" type="submit" disabled={isLoading == true}>
               {isLoading ? <CircularProgress size={40} /> :  'login'}
          </Button> 
        </form>

     </div>
  </>
}
