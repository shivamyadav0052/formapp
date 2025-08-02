// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';

function App() {


//   const[firstName, setFirstName] =useState("");
//   const[lastName, setLastName]= useState("");

//   console.log(firstName);
//   console.log(lastName);

//   function changeFirstNameHandler(event){
// setFirstName(event.target.value);
//   }

// function changeLastNameHandler(event){
// setLastName(event.target.value);
// }


const [formData, setFormData]=useState( {firstName: "", lastName: "", email:"",comments:"", isVisible:true, mode:"", favCar:"" } );

// console.log(formData);

function changeHandler(event) {
  const{name, value, checked, type}=event.target
 setFormData(prevFormData => {
  return{
    ...prevFormData,
    [name]: type ==="checkbox" ? checked : value
  }
 });
}

function submitHandler(event){
  event.preventDefault();
  //print
  console.log("Finally printing the entireform ka data....")
  console.log(formData);
}

  return (
    <div className="App">
<form onSubmit={submitHandler}>
  <input
  type="text"
  placeholder='first name'
  onChange={changeHandler}
  name="firstName"
  value={formData.firstName}
  />

  <br/>
  <br></br>


  <input
  type="text"
  placeholder='last name'
  onChange={changeHandler}
  name="lastName"
  value={formData.lastName}
  />

  <br/>
  <br></br>

 <input
 type="email"
 placeholder="Enter your email here"
 onChange={changeHandler}
 name="email"
 value={formData.email}
 />

 <br></br>
 <br></br>
 <textarea
 placeholder='enter your comments here'
 onChange={changeHandler}
 name="comments"
 value={formData.comments}
 />

<br/>
<br></br>
<input
type="checkbox"
onChange={changeHandler}
name='isVisible'
checked={formData.isVisible}
/>

<label htmlFor='isVisible'>Am I visible ?</label>

<br/>
<br/>

<fieldset>
  <legend>Mode:</legend>

  <input
type="radio"
onChange={changeHandler}
name="mode"
value="Online-Mode"
id="Online-Mode"
checked={formData.mode === "Online-Mode"}
/>
<label htmlFor='Online-mode'>Online Mode</label>

<input
type="radio"
onChange={changeHandler}
name="mode"
value="Offline-Mode"
id="Offline-Mode"
checked={formData.mode === "Offline-Mode"}


/>
<label htmlFor='Offline-mode'>Offline Mode</label>
</fieldset>


<select 
  onChange={changeHandler}
  name="favCar"
  id="favCar"
  value={formData.favCar}

>
  <option value="scarpio">Scarpio</option>
  <option value="Fortuner">Fortuner</option>
  <option value="Swift Dizer">Swift Dizer</option>
  <option value="Bolero">Bolero</option>
  <option value="Defender">Defender</option>

</select>
<label htmlFor='favCar'>Tell me your Favourite Car ?</label>

{/* <input type="submit" value="submit"/> */}
<br/>
<br/>
<button>Sumit</button>
</form>
    </div>
  );
}

export default App;
