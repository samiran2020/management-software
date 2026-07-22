import { createFileRoute } from '@tanstack/react-router'
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export const Route = createFileRoute('/auth/forget-password')({
  component: ForgetPasswordPage,
})

function ForgetPasswordPage() {

  return (
    
    <div className=" min-h-screen flex flex-col justify-center items-center bg-[#EFF0F2] _login_screen ">
        <div className=" p-8 max-w-3/12 w-full text-center">
          <h1 className=' text-3xl font-bold'><span className='font-light'>Welcome to</span> <br></br>Project Management</h1>
          <p className=' uppercase text-xs leading-1 tracking-wider mt-5 text-[#979797]'>Forgot your password?</p>
          <div className=" flex flex-col gap-4 mt-8 _login_form p-5 py-7">
              <FieldGroup>
                <Field orientation="vertical" >
                  <Field>
                    <FieldLabel htmlFor="fieldgroup-email" className=' uppercase text-xs  tracking-wider '>Email</FieldLabel>
                    <Input
                      type="email"
                      placeholder="work E-mail"
                      className='custome-input-design'
                    />
                  </Field>

                </Field>
                <Field orientation="vertical" >
                  <Button type="submit"  className='custome-button cursor-pointer'>Send me the link</Button>
                </Field>
              </FieldGroup>
          </div>
          <small className=' flex text-xs font-light leading-4 mt-5 text-[#7a7a7a]'>This site is protected by reCAPTCHA and the Privacy Statement and Terms of Service apply.</small>

        </div>
    </div>
  )
}
