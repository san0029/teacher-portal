import LoginForm from "../components/LoginContainer"
import teacher from '../assets/teacher1.jpg'
import Image from "next/image";
import { Background } from "./loginStyled";
export default function LoginPage() {

  return <Background>
  <div style={{display:'flex' , width:"600px", justifyContent:"flex-end",alignItems:"center", borderRadius:"5px", boxShadow:"#2d2d86 5px 5px 10px 4px"}}>
    <Image src={teacher} alt="teacher" width={200} height={300}/>
    <LoginForm />
    </div>
    </Background>;
}