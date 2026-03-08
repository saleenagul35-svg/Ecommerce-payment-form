

import React, { useEffect, useState } from "react";
import { CreditCard, Lock } from "lucide-react";
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Slide from '@mui/material/Slide';

const PaymentForm = () => {
  const [errors, setErrors] = useState({})
  const [Submitted , setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    Name: "", Email: "", PhoneNumber: "", Country: "", CardNumber: "", CVV: "", ExpiryDate: "", Address: ""
  })
  const [saveForm, setSaveForm] = useState([])
  const handleForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }


  const validation = () => {
    const [day, month, year] = formData.ExpiryDate.split("/")
    const expiry = new Date(`20${year}`, month, day);
    const today = new Date();

    let newErrors = {}
    if (!/^[A-Za-z\s]{3,}$/.test(formData.Name)) {
      newErrors.Name = "Enter valid Name"
    }
    if (!/^\d{3}$/.test(formData.CVV)) {
      newErrors.CVV = "CVV must be 3 digits"
    }
    if (!/^\d{7,}$/.test(formData.PhoneNumber)) {
      newErrors.PhoneNumber = "Enter valid phone number"
    }
    if (formData.Address.trim().length < 15) {
      newErrors.Address = "Enter valid address"
    }
    if (!/^[A-Za-z]{4,}$/.test(formData.Country)) {
      newErrors.Country = "Enter valid country name"
    }
    if (!/^\d{16}$/.test(formData.CardNumber)) {
      newErrors.CardNumber = "Card number must be 16 digits "
    }
    if (!/^(0[1-9]|1[0-9]|2[0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{2}$/.test(formData.ExpiryDate)) {
      newErrors.ExpiryDate = "Enter valid expiry date"
    }
    if (expiry < today) {
      newErrors.ExpiryDate = "Card is expired"
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email)) {
      newErrors.Email = "Enter valid email address"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const SubmitForm = (e) => {
    e.preventDefault()
    if (!validation()) return

    setSaveForm((prev) => [
      ...prev,
      {
        id: Date.now(),
        Name: formData.Name,
        Email: formData.Email,
        PhoneNumber: formData.PhoneNumber,
        Country: formData.Country,
        CardNumber: formData.CardNumber,
        CVV: formData.CVV,
        ExpiryDate: formData.ExpiryDate,
        Address: formData.Address
      }
    ])
    setFormData({
      Name: "", Email: "", PhoneNumber: "", Country: "", CardNumber: "", CVV: "", ExpiryDate: "", Address: ""
    })
    setSubmitted(true)
    setTimeout(()=>
       setSubmitted(false),3000
    )
    
   


    
  }
   useEffect(() => {
      console.log(saveForm);
    }, [saveForm])

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
   
    <Stack sx={{ width: '25%', position:"fixed", top:"20px", right:"20px"}} spacing={2}>
       <Slide direction="left" in={Submitted} mountOnEnter unmountOnExit  timeout={500}>
     <Alert severity="success">This is a success Alert.</Alert>
     </Slide>
    </Stack>
    
      <div className="bg-white w-full max-w-xl rounded-xl shadow-md p-8 ">


        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gray-900 p-3 rounded-lg">
            <CreditCard className="text-white w-6 h-6" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Payment Details
            </h2>
            <p className="text-gray-500 text-sm">
              Enter your card information below
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={SubmitForm}>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              name="Name"
              value={formData.Name}
              required
              onChange={handleForm}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            {errors.Name && (
              <p className="text-red-500 text-sm">{errors.Name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              placeholder="john@example.com"
              onChange={handleForm}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            {errors.Email &&
              <p className="text-red-500 text-sm">{errors.Email}</p>
            }
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="PhoneNumber"
                value={formData.PhoneNumber}
                placeholder="0300-4567384"
                onChange={handleForm}
                maxLength={12}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              {errors.PhoneNumber &&
                <p className="text-red-500 text-sm">{errors.PhoneNumber}</p>
              }
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Country
              </label>
              <input
                type="text"
                name="Country"
                value={formData.Country}
                placeholder="Pakistan"
                onChange={handleForm}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              {errors.Country &&
                <p className="text-red-500 text-sm">{errors.Country}</p>
              }
            </div>
          </div>
          {/* Card Number */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Card Number
            </label>
            <input
              type="text"
              name="CardNumber"
              value={formData.CardNumber}
              maxLength={16}
              placeholder="1234 5678 9012 3456"
              onChange={handleForm}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            {errors.CardNumber &&
              <p className="text-red-500 text-sm">{errors.CardNumber}</p>
            }
          </div>

          {/* Expiry + CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Expiry Date
              </label>
              <input
                type="text"
                maxLength={8}
                name="ExpiryDate"
                value={formData.ExpiryDate}

                placeholder="DD/MM/YY"
                onChange={handleForm}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              {errors.ExpiryDate &&
                <p className="text-red-500 text-sm">{errors.ExpiryDate}</p>
              }
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                CVV
              </label>
              <input
                type="password"
                name="CVV"
                maxLength={3}
                value={formData.CVV}
                placeholder="•••"
                onChange={handleForm}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              {errors.CVV &&
                <p className="text-red-500 text-sm">{errors.CVV}</p>
              }
            </div>
          </div>

          {/* Billing Address */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Billing Address
            </label>
            <input
              type="text"
              name="Address"
              placeholder="123 Main St, City,"
              value={formData.Address}
              onChange={handleForm}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            {errors.Address &&
              <p className="text-red-500 text-sm">{errors.Address}</p>
            }
          </div>

          {/* Button */}
          <button

            className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
          >
            Pay Now
          </button>

          {/* Footer */}
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm pt-2">
            <Lock size={16} />
            <span>Secured with 256-bit encryption</span>
          </div>

        </form>
      </div>
    </div>
  );
}
export default PaymentForm