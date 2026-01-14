"use client"
import { Button,  CircularProgress,  FormControl,  FormControlLabel,  FormLabel,  Radio,  RadioGroup,  TextField } from "@mui/material"
import { useFormik } from 'formik';
import { useDispatch, useSelector } from "react-redux";
 import * as yup from 'yup';
import { State } from "../_redux/store";
import { setError, setLoading, setToken } from "../_redux/authSlice";
import { error } from 'console';
import { useRouter } from "next/navigation";





export default function Register() {

let isLoading = useSelector((store: State)=> store.auth.isLoading)
let dispatch =useDispatch()
let route = useRouter()


   async function register(values: {name:string , email:string , password:string , rePassword:string, dateOfBirth: string, gender: string   }) {

      dispatch(setLoading())
       let res = await fetch( `https://linked-posts.routemisr.com/users/signup` , {
         method: 'POST',
         body:JSON.stringify(values),
         headers:{
            'content-type' : "application/json"
         }
       })
       let data = await res.json()

       if(res.ok){
         dispatch(setToken(data.token))
         route.push('/login')
       }else{
         dispatch(setError(data.error))
       }


   }

  const registerValid = yup.object().shape({
   name: yup.string().required('required name'),
   email:yup.string().required('required email').email('enter valid email'),
   password:yup.string().required('required password').matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
    "Password must be at least 8 characters and include at least one number"
  ),
    rePassword: yup.string() .oneOf([yup.ref('password')], 'Passwords must match').required('required rePassword'),
    dateOfBirth: yup.string().required('required date of birth'),
     gender: yup.string().required('required gender'),
  }
  ) 

let {handleSubmit , handleBlur , handleChange , values , touched , errors , setFieldValue} =useFormik({
   initialValues:{
      name:"",
      email:"",
      password:'',
      rePassword: "",
      dateOfBirth:"",
      gender:"",
   },
   onSubmit: register,
   validationSchema:registerValid
})



  return <>
     <div  className="container">
               
       <h2 style={{textAlign: 'center' , paddingTop: '30px' , fontSize: '32px'}}>Register Page </h2>
  
        <form onSubmit={handleSubmit} style={{display: 'flex' , flexDirection:'column', width:"50%" , margin:'auto', gap: '1.5rem' , padding:'1rem'}}>

        <TextField onChange={handleChange} value={values.name} onBlur={handleBlur} id="name" label="Name" type="text" variant="standard" name="name" />
        {touched.name && errors.name && (
         <p style={{ color: 'red', fontSize: '14px' }}>{errors.name}</p>)}
        <TextField onChange={handleChange} value={values.email} onBlur={handleBlur} id="email" label="Email" type="email" variant="standard" name="email" />
        {touched.email && errors.email && (
         <p style={{ color: 'red', fontSize: '14px' }}>{errors.email}</p>)}
        <TextField onChange={handleChange} value={values.password} onBlur={handleBlur}  id="password" label="Password" type="password" variant="standard" name="password" />
        {touched.password && errors.password && (
          <p style={{ color: 'red', fontSize: '14px' }}>{errors.password}</p>)}
        <TextField onChange={handleChange} value={values.rePassword} onBlur={handleBlur}  id="rePassword" label="RePassword" type="password" variant="standard" name="rePassword" />
        {touched.rePassword && errors.rePassword && (
          <p style={{ color: 'red', fontSize: '14px' }}>{errors.rePassword}</p>)}
          <TextField onChange={handleChange} value={values.dateOfBirth} onBlur={handleBlur}id="dateOfBirth" type="date"variant="standard"name="dateOfBirth" InputLabelProps={{ shrink: true }}/>
        {touched.dateOfBirth && errors.dateOfBirth && (
          <p style={{ color: 'red', fontSize: '14px' }}>{errors.dateOfBirth}</p>)}
            <FormControl>
            <FormLabel id="gender-label">Gender</FormLabel>
            <RadioGroup
              row
              aria-labelledby="gender-label"
              name="gender"
              value={values.gender}
              onChange={(e) => setFieldValue("gender", e.target.value)}
            >
              <FormControlLabel value="male" control={<Radio />} label="Male" />
              <FormControlLabel value="female" control={<Radio />} label="Female" />
            </RadioGroup>
          </FormControl>
          {touched.gender && errors.gender && <p style={{ color: 'red', fontSize: '14px' }}>{errors.gender}</p>}

           <Button variant="contained" type="submit" disabled={isLoading == true}>
               {isLoading ? <CircularProgress size={40} /> :  'Sign up'}
          </Button> 
        </form>

     </div>
  </>
}
