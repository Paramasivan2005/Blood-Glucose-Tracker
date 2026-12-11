import { z } from "zod"

export const registerValidator = z.object({
    name: z.string().trim().min(2, "Name must contain atleast 2 letters").max(100, "Name cannot exceed 100 characters"),
    email: z.string().trim().email("Please Enter a valid Email").transform((value) => value.toLowerCase()),
    password: z.string().min("8", "password my contain atleast 8 characters").max(72, "password too long"),
});

export const loginValidator = z.object({
    email: z.string().trim().email("Please enter a valid email").transform((value)=>value.toLowerCase()),
    password: z.string().min("8", "password my contain atleast 8 characters").max(72, "password too long"),
})