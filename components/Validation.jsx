import React from 'react';
import * as yup from 'yup';

export const EventValidationSchema = yup.object().shape({
  name: yup
      .string()
      .email("Please enter valid email")
      .required('Name is required'),
      description: yup
      .string()
      .required('Description is required'),
      startDate: yup
      .string()
      .required('Start date is required'),
      endDate: yup
      .string()
      .required('End date is required'),
      bank: yup
      .number()
      .required('Bank account is required'),
      address: yup
       .string()
       .required('Address is required'),
      /*requiredOptions: yup.array(
        yup.object({
            active: yup.boolean().required('Choose any variant')
        })
    ),
    tickets:   yup.array(
      yup.object({
        regularCount: yup.number().required('Regular count is required'),
        regularPrice: yup.number().required('Regular price is required'),
        name: yup.string().required('Name count is required')
      })),*/

  });