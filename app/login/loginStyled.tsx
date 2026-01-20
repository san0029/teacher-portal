"use client"

import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"

export const Background= styled(Box)(() => ({
minHeight:"100vh",
backgroundImage:"url('/images/loginBackground.jpg')",
backgroundSize:"cover",
backgroundPosition:"center",
backgroundRepeat:"no-repeat",
display:"flex",
alignItems:"center",
justifyContent:"center",
position:"relative"
}))
