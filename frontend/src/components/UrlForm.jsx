//is component ka kaam hai sirf form handling ka  
import React , {useState} from "react"
import axios from 'axios'
import { createShortUrl } from "../api/shortUrl.api.js";

const UrlForm = () => {
   
    const [url,setUrl] = useState("hello");  //initial value is null //state management virtual dom aur real dom me compare karke fhir unme changes kr skta  
    const [shortUrl,setShortUrl] = useState("https://www.google.com");
   const [copied,setCopied] = useState(false);

    //console.log(url);
   // setValue("new value");   //setValue kehta ek state change hui to apko krna padega re render ye aise call kiya to infinte bar call hoga
//    usually ek function banate setValue ke liye
      //usually ek input ke sath lagate state change krne ke liye
   
//onInput ya onChange bhi likh skta

const handleSubmit = async () => {
      //  event.preventDefault(); ye tab jab onSubmit me form me lga rhe
         //const data = await axios.post("/api/create",{url}); //yaha pe ye localhost:5173 pe ja rha par hme 3000 pe jana ya to direct pura url daal do 
        //const {data} = await axios.post("http://localhost:3000/api/create",{url});      //ab yaha pe cors ki dikkat aayegi to wo maintain krna
          const shortUrl = await createShortUrl(url)
        //console.log(data);  //cors kya krta batata ki backend ko kon konsi domains ko blacklist nhi krna ya kinhe allow krna measn whitelist
        setShortUrl(shortUrl);
      }

      const handleCopy = () => {
         navigator.clipboard.writeText(shortUrl);           //shortUrl ko paste krne ke liye ya use niche dikhane ke liye 
          setCopied(true);

         //reset copied state after 2 seconds
         setTimeout( () => {
           setCopied(false);
           },2000);
      }

return (     //div ke jagah agr form choose krta to submit krne par saari detail mil jaati from ki  but isme nhi milenge button key event me
  // is case me alag se kuch jarurat nhi why - vecause yaha alag saare variable like url ke liye state manage kr rhe
    <div className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
            Enter your URL
          </label>
          <input
            type="url"
            id="url" 
            value = {url}   //two way binding kr di simple iski url ki value bhi daal di aur update value bhi daal di
            onInput = {(event) => setUrl(event.target.value)}   //value change ho isliye event.ta.value kiya nhi to kuch fix value likh wo fix ho jaaeygi
             required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
             onClick={handleSubmit}
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >Shorten URL
        </button>

        {shortUrl && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Your shortened URL:</h2>
            <div className="flex items-center">
              <input
                type="text"
                readOnly
                value={shortUrl}
                className="flex-1 p-2 border border-gray-300 rounded-l-md bg-gray-50"
              />
               <button
                onClick={handleCopy} 
                className={`px-4 py-2 rounded-r-md transition-colors duration-200 ${
                  copied 
                    ? 'bg-green-500 text-white hover:bg-green-600' 
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )} 
    
      </div>
        
  )
}

export default UrlForm


//  {/* {error && (
//           <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
//             {error}
//           </div>
//         )}
//         {isAuthenticated && (
//           <div className="mt-4">
//             <label htmlFor="customSlug" className="block text-sm font-medium text-gray-700 mb-1">
//               Custom URL (optional)
//             </label>
//             <input
//               type="text"
//               id="customSlug"
//               value={customSlug}
//               onChange={(event) => setCustomSlug(event.target.value)}
//               placeholder="Enter custom slug"
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//         )}
//         {shortUrl && (
//           <div className="mt-6">
//             <h2 className="text-lg font-semibold mb-2">Your shortened URL:</h2>
//             <div className="flex items-center">
//               <input
//                 type="text"
//                 readOnly
//                 value={shortUrl}
//                 className="flex-1 p-2 border border-gray-300 rounded-l-md bg-gray-50"
//               />
//                <button
//                 onClick={handleCopy}
//                 className={`px-4 py-2 rounded-r-md transition-colors duration-200 ${
//                   copied 
//                     ? 'bg-green-500 text-white hover:bg-green-600' 
//                     : 'bg-gray-200 hover:bg-gray-300'
//                 }`}
//               >
//                 {copied ? 'Copied!' : 'Copy'}
//               </button>
//             </div>
//           </div>
//         )} */}


// # ab handlesubmit me use kr skte ye to fetch ya to axios ya to tanstack query
// # fetch by default javascript ke pass hota hai to kuch alag se install nhi krna padta
// # axios alag se install krna padta but axios apko bahut bda encapsulation ya abstractoin de deta jis se wo use krne me bahut easy hote
// fetch me fetch karo method alag se likho  headers alag se do  phir .then lagao phir json me convert karo phir usme se data niklega 