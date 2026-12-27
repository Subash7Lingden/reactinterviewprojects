// import { forwardRef, useState } from "react";

// function FormValidation() {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });
//   const [errors, setErrors] = useState({
//     username: "",
//     password: "",
//     email: "",
//   });

//   function hanleFormChange(event) {
//     const { name, value } = event.target;
//     setFormData({
//       ...FormData,
//       [name]: value,
//     });
//     validateInput(name, value);
//   }

//   function validateInput(getName, getValue) {
//     switch (getName) {
//       case "username":
//         setErrors((prevErrors) => ({
//           ...prevErrors,
//           username:
//             getValue.length < 3 ? "Username must be at least 3 character" : "",
//         }));

//         break;
//       case "email":
//         setErrors((prevErrors) => ({
//           ...prevErrors,
//           email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(getValue)
//             ? ""
//             : "Invalid email address",
//         }));
//         break;

//       case "password":
//         setErrors((prevErrors) => ({
//           ...prevErrors,
//           password:
//             getName.length < 5 ? "password must be atleast 5 characaters" : '',
//         }));
//         break;

//       default:
//         break;
//     }
//   }


//   function handleFormSubmit(event) {
//     event.preventDefault();
    
//     const validateErrors =  {};

//     Object.keys(formData).forEach(dataItem=> {
//         validateInput(dataItem, formData[dataItem])
//         if (errors[dataItem]) {
//           validateErrors[dataItem] = errors[dataItem]  
//         }
//     })

//     setErrors(prevErrors=> ({
//         ...prevErrors,
//         ...validateErrors
//     }))
//   }

//   if (Object.values(validateErrors).every(error=> error === '')) {
//     // perform your form submission logic
//   } else {
//     console.log('error is present, please fix it');
    
//   }

//   console.log(errors);

//   return (
//     <div className="simple-form-validation">
//       <h1>Simple Form Validation</h1>
//       <form onSubmit={handleFormSubmit}>
//         <div className="input-wrapper">
//           <label htmlFor="username">User Name</label>
//           <input
//             type="text"
//             name="username"
//             placeholder="Enter your username"
//             id="username"
//             value={formData.username}
//             onChange={hanleFormChange}
//           />
//           <span>{errors?.username}</span>
//         </div>

//         <div className="input-wrapper">
//           <label htmlFor="email">Email</label>
//           <input
//             id="email"
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={hanleFormChange}
//           />
//         </div>
//         <span>{errors?.email}</span>

//         <div className="input-wrapper">
//           <label htmlFor="password">Password</label>
//           <input
//             id="password"
//             type="password"
//             name="password"
//             placeholder="Enter your password"
//             value={formData.password}
//             onChange={hanleFormChange}
//           />
//         </div>
//         <span>{errors?.password}</span>

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }
// export default FormValidation;



import { useState } from "react";
import './formvalidation.css';

function FormValidation() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    password: "",
    email: "",
  });

  function validateInput(name, value) {
    switch (name) {
      case "username":
        return value.length < 3
          ? "Username must be at least 3 characters"
          : "";

      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "Invalid email address";

      case "password":
        return value.length < 5
          ? "Password must be at least 5 characters"
          : "";

      default:
        return "";
    }
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // validateInput(name, value);

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: validateInput(name, value),
    }));
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const validateErrors = {};

    Object.keys(formData).forEach((name) => {
      validateErrors[name] = validateInput(
        name,
        formData[name]
      );
    });

    setErrors(validateErrors);

    const hasErrors = Object.values(validateErrors).some(
      (error) => error !== ""
    );

    if (!hasErrors) {
      console.log("Form submitted successfully!", formData);
    } else {
      console.log("Errors are present. Please fix them.");
    }
  }

  return (
    <div className="form-validation-container">
      <h1>Simple Form Validation</h1>

      <form onSubmit={handleFormSubmit}>
        <div className="input-wrapper">
          <label htmlFor="username">User Name</label>
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Enter your username"
            value={formData.username}
            onChange={handleFormChange}
          />
          <span>{errors.username}</span>
        </div>

        <div className="input-wrapper">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleFormChange}
          />
          <span>{errors.email}</span>
        </div>

        <div className="input-wrapper">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleFormChange}
          />
          <span>{errors.password}</span>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormValidation;
