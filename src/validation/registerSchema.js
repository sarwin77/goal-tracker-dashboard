import * as yup from "yup";

export const registerSchema = yup.object({
    goalTitle: yup
        .string()
        .required("Please enter a title")
        .min(3, "Goal title must be at least 3 characters long"),
    category: yup
        .string().required("Category is required!"),
    type: yup
        .string().required('Type is required')
    ,
    target: yup
        .number()
        .required("Target is required!")
        .typeError('Target must be a number!')
        .positive('Target must be positive'),
})