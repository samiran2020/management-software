// routes/auth/login.tsx

import { createFileRoute } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'


import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export const Route = createFileRoute('/auth/login')({
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()

  const login = () => {
    localStorage.setItem('token', 'demo-token')

    navigate({
      to: '/app/dashboard',
    })
  }

  return (
    
    <div className=" min-h-screen flex flex-col justify-center items-center bg-[#EFF0F2] _login_screen ">
        <div className=" p-8 max-w-3/12 w-full text-center">
          <h1 className=' text-3xl font-bold'><span className='font-light'>Welcome to</span> <br></br>Project Management</h1>
          <p className=' uppercase text-xs leading-1 tracking-wider mt-5 text-[#979797]'>To get started, please sign in</p>
          <div className=" flex flex-col gap-4 mt-8 _login_form p-5 py-7">
              <FieldGroup>
                <Field orientation="vertical" >
                  <Field>
                    <FieldLabel htmlFor="fieldgroup-email" className=' uppercase text-xs  tracking-wider '>Email</FieldLabel>
                    <Input
                      id="fieldgroup-email"
                      type="email"
                      placeholder="name@example.com"
                      className='custome-input-design'
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="fieldgroup-name" className=' uppercase text-xs  tracking-wider  '>Password</FieldLabel>
                    <Input id="fieldgroup-name" type='password' placeholder="******"  className='custome-input-design'/>
                  </Field>
                </Field>
                <Field orientation="vertical" >
                  <Button type="submit" onClick={login} className='custome-button cursor-pointer'>Continue</Button>
                  <span className="SeparatorRow">
                    <span className="SeparatorRow-horizontalLine"></span>
                    <span className="TypographyPresentation TypographyPresentation--colorWeak TypographyPresentation--medium SeparatorRow-label HighlightSol HighlightSol--buildingBlock">or</span>
                    <span className="SeparatorRow-horizontalLine"></span>
                  </span>
                  <Button type="submit" variant={'outline'} onClick={login} className=' h-12 shadow-none cursor-pointer outline-button'>

                    <svg aria-hidden="true" className="ButtonThemeablePresentation-leftIcon OauthSignInButton-logo" viewBox="0 0 18 18" width="18" height="18"><path d="M17.64,9.20454545 C17.64,8.56636364 17.5827273,7.95272727 17.4763636,7.36363636 L9,7.36363636 L9,10.845 L13.8436364,10.845 C13.635,11.97 13.0009091,12.9231818 12.0477273,13.5613636 L12.0477273,15.8195455 L14.9563636,15.8195455 C16.6581818,14.2527273 17.64,11.9454545 17.64,9.20454545 L17.64,9.20454545 Z" fill="#4285F4"></path><path d="M9,18 C11.43,18 13.4672727,17.1940909 14.9563636,15.8195455 L12.0477273,13.5613636 C11.2418182,14.1013636 10.2109091,14.4204545 9,14.4204545 C6.65590909,14.4204545 4.67181818,12.8372727 3.96409091,10.71 L0.957272727,10.71 L0.957272727,13.0418182 C2.43818182,15.9831818 5.48181818,18 9,18 L9,18 Z" fill="#34A853"></path><path d="M3.96409091,10.71 C3.78409091,10.17 3.68181818,9.59318182 3.68181818,9 C3.68181818,8.40681818 3.78409091,7.83 3.96409091,7.29 L3.96409091,4.95818182 L0.957272727,4.95818182 C0.347727273,6.17318182 0,7.54772727 0,9 C0,10.4522727 0.347727273,11.8268182 0.957272727,13.0418182 L3.96409091,10.71 L3.96409091,10.71 Z" fill="#FBBC05"></path><path d="M9,3.57954545 C10.3213636,3.57954545 11.5077273,4.03363636 12.4404545,4.92545455 L15.0218182,2.34409091 C13.4631818,0.891818182 11.4259091,0 9,0 C5.48181818,0 2.43818182,2.01681818 0.957272727,4.95818182 L3.96409091,7.29 C4.67181818,5.16272727 6.65590909,3.57954545 9,3.57954545 L9,3.57954545 Z" fill="#EA4335"></path></svg>

                    Continue with Google

                  </Button>
                  <Button type="reset" variant="link" className=' inline-flex  w-max mx-auto  text-xs  tracking-wider text-[#979797] cursor-pointer hover:text-black font-normal'> Forgot Password?</Button>
                </Field>
              </FieldGroup>
          </div>
          <small className=' flex text-xs font-light leading-4 mt-5 text-[#7a7a7a]'>This site is protected by reCAPTCHA and the Privacy Statement and Terms of Service apply.</small>

        </div>
    </div>
  )
}




