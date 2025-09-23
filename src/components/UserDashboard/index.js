import './index.css'

import { useState,useEffect } from 'react'


import { CiSearch } from "react-icons/ci";

const UserDashboard = () => {
   const [userData,setUserData] = useState([])
   const [formData,setFormData] = useState({firstName:'',lastName:'',email:'',department:''})
   const [isLoading,setLoading] = useState(true)
   const [searchInput,setSearchInput] = useState('')
   const [filter,setFilter] = useState("fullName")
   
  useEffect(() => {
    try{
        fetch('https://jsonplaceholder.typicode.com/users') // fake data from 'JSONPlaceholder'
  .then((response) => response.json())
  .then((json) => setUserData(json));
    setLoading(false)
    }catch(err){
        console.log(`Error:${err}`)
    }
  },[])

//Edit 

const handleEdit = (id) => {
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  .then((response) => response.json())
  .then((json) => setFormData(json))  
  .catch((err) => (console.log(`Error:${err}`)))  // edit functionality not working properly due to names and other data mismatches with API data
   
}

const handleChange = (e) => {
 setFormData(e.target.value)
}

//Delete function using filter since delte ApI is fake
  const handleDelete = (id) => {
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
  method: 'DELETE',
})
  .then((response) => {   //Since Delete API is fake, Used other form to delete from UI
    if(response.ok){
      const list = userData.filter(each => each.id !== id)
      setUserData(list)
    }
  })

.catch((err) => console.log(`Error:${err}`))
}

 
     const onSubmitForm = (e) => {
     e.preventDefault()
    if(formData.firstName !=='' || formData.lastName !==''|| formData.email !=='' || formData.department !==''){
      try{
      fetch('https://jsonplaceholder.typicode.com/users', {
  method: 'POST',
  body: JSON.stringify({
   formData
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
}) 
  .then((response) => { 
    if(response.ok){
     const newUser = {
    formData
     }
     const list = [...userData,newUser]
     setUserData(list)
      //submitting has a problem due to name match (API data doesn't contain firstname and lastname it contains only 'name')
    }
  })
 
}
catch(err){
  console.log(`Error: ${err}`)
}
}}
    
   //    const sortResults = [...userData].sort()
  
  const searchResults = userData.filter(each => each.name.toLowerCase().includes(searchInput.toLowerCase()))
 
    return (
        <div className='user-dashboard-container'>
         <h1>User Details Dashboard</h1>
         <div className='search-container'>
            <CiSearch size={30} />
            <input type="search" className='search-box' placeholder='Search here...' value={searchInput} onChange={(e) =>setSearchInput(e.target.value)} />
         </div>
         <div className='filter-container'>
          <p>Filter By</p>
         <select value={filter} onChange={(e) => setFilter(e.target.value)}>
         <option value='name'>FullName</option>
         <option value="email">Email</option>
         <option value="department">Department</option>
         </select>
       </div>
         <table   className='table'> 
            <thead> 
            <tr>
                <th>Id</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Department</th>
            </tr>
            </thead>
            <tbody> 
             {isLoading ? (<tr><td>...Loading</td></tr>): (
              searchResults.length >0 ? (searchResults.map(each => {
                return (
                    <tr key={each.id}>
                <td>{each.id}</td>
                <td>{each.name.split(" ")[0]}</td>
                <td>{each.name.split(" ")[1]}</td>
                <td>{each.email}</td>
                <td>{each.company.name}</td>         
                <td> <button onClick={() => handleDelete(each.id)}>Delete</button></td>
                <td><button onClick={() => handleEdit(each.id)}>Edit</button></td>
               </tr>
                ) // used company name data from API for department since API doesn't contain department data
              })) :(  userData.map(each => {
                return (
                    <tr key={each.id}>
                <td>{each.id}</td>
                <td>{each.name.split(" ")[0]}</td>
                <td>{each.name.split(" ")[1]}</td>
                <td>{each.email}</td>
                <td>{each.company.name}</td>         
                <td> <button onClick={() => handleDelete(each.id)}>Delete</button></td>
                <td><button onClick={() => handleEdit(each.id)}>Edit</button></td>
               </tr>
                ) 
              }))
            
             )} 
             
              </tbody>
             
         </table>
         <div className='user-form-container'> 
         <h1 className='form-heading'>User Details Form</h1>
         <form type="submit" onClick={onSubmitForm}>
        <div className='input-container'>
          <label htmlFor='firstName'>First Name</label>
          <input value={formData.firstName} onChange={handleChange} className='input-feild' id="firstName" type="text"/>
        </div>
        <div className='input-container'>
          <label htmlFor='lastName'>Last Name</label>
          <input value={formData.lastName} onChange={handleChange}  className='input-feild' id="lastName" type="text"/>
        </div>
        <div className='input-container'>
          <label htmlFor='email'>Email</label>
          <input value={formData.email} onChange={handleChange}  className='input-feild' id="email" type="text"/>
        </div>
        <div className='input-container'>
          <label htmlFor='department'>Department</label>
          <input value={formData.department} onChange={handleChange}  className='input-feild' id="department" type="text"/>
        </div>
        <div className='form-btns-container'>
         <button  className='form-btn' type="submit">Submit</button>
        </div>
          </form>
        </div>
        </div>
    )
}


export default UserDashboard
